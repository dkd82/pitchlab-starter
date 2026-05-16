import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createTestApp } from './helpers.js';

async function createDeck(app) {
  const res = await request(app).post('/decks').send({
    title: 'Acme Robotics',
    audience: 'Seed investors',
    style: 'vc'
  });
  expect(res.status).toBe(201);
  return res.body;
}

async function createSlide(app, deckId, payload) {
  const res = await request(app).post(`/decks/${deckId}/slides`).send({
    kind: 'cover',
    title: 'Cover',
    body: 'Hello',
    ...payload
  });
  expect(res.status).toBe(201);
  return res.body;
}

async function getDeck(app, deckId) {
  const res = await request(app).get(`/decks/${deckId}`);
  expect(res.status).toBe(200);
  return res.body;
}

describe('slides API', () => {
  it('adds slides at the end when order is omitted', async () => {
    const { app, db } = createTestApp();
    const deck = await createDeck(app);

    const first = await createSlide(app, deck.id, { title: 'One' });
    const second = await createSlide(app, deck.id, { title: 'Two' });

    expect(first.order).toBe(1);
    expect(second.order).toBe(2);
    db.close();
  });

  it('inserts a slide at an occupied order and keeps order unique', async () => {
    const { app, db } = createTestApp();
    const deck = await createDeck(app);

    await createSlide(app, deck.id, { title: 'One' });
    await createSlide(app, deck.id, { title: 'Three' });
    const inserted = await createSlide(app, deck.id, { title: 'Two', order: 2 });
    const detail = await getDeck(app, deck.id);
    const duplicateOrderRows = db.prepare(`
      SELECT slide_order, COUNT(*) AS count FROM slides GROUP BY deck_id, slide_order HAVING count > 1
    `).all();

    expect(inserted.order).toBe(2);
    expect(detail.slides.map((slide) => slide.title)).toEqual(['One', 'Two', 'Three']);
    expect(detail.slides.map((slide) => slide.order)).toEqual([1, 2, 3]);
    expect(duplicateOrderRows).toEqual([]);
    db.close();
  });

  it('patches slide fields without changing order', async () => {
    const { app, db } = createTestApp();
    const deck = await createDeck(app);
    const slide = await createSlide(app, deck.id, { notes: 'Old notes' });

    const res = await request(app).patch(`/decks/${deck.id}/slides/${slide.id}`).send({
      title: 'Updated',
      notes: null
    });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      id: slide.id,
      title: 'Updated',
      notes: null,
      order: 1
    });
    db.close();
  });

  it('reorders a slide on patch and compacts orders', async () => {
    const { app, db } = createTestApp();
    const deck = await createDeck(app);

    const first = await createSlide(app, deck.id, { title: 'One' });
    await createSlide(app, deck.id, { title: 'Two' });
    await createSlide(app, deck.id, { title: 'Three' });

    const res = await request(app).patch(`/decks/${deck.id}/slides/${first.id}`).send({ order: 3 });
    const detail = await getDeck(app, deck.id);

    expect(res.status).toBe(200);
    expect(res.body.order).toBe(3);
    expect(detail.slides.map((slide) => slide.title)).toEqual(['Two', 'Three', 'One']);
    expect(detail.slides.map((slide) => slide.order)).toEqual([1, 2, 3]);
    db.close();
  });

  it('deletes a slide and compacts remaining orders', async () => {
    const { app, db } = createTestApp();
    const deck = await createDeck(app);

    await createSlide(app, deck.id, { title: 'One' });
    const second = await createSlide(app, deck.id, { title: 'Two' });
    await createSlide(app, deck.id, { title: 'Three' });

    const deleteRes = await request(app).delete(`/decks/${deck.id}/slides/${second.id}`);
    const detail = await getDeck(app, deck.id);

    expect(deleteRes.status).toBe(204);
    expect(detail.slides.map((slide) => slide.title)).toEqual(['One', 'Three']);
    expect(detail.slides.map((slide) => slide.order)).toEqual([1, 2]);
    db.close();
  });

  it('rejects invalid slide input and unknown resources', async () => {
    const { app, db } = createTestApp();
    const deck = await createDeck(app);

    const invalidKind = await request(app).post(`/decks/${deck.id}/slides`).send({
      kind: 'bad',
      title: 'Bad',
      body: 'Bad'
    });
    const invalidOrder = await request(app).post(`/decks/${deck.id}/slides`).send({
      kind: 'cover',
      title: 'Bad',
      body: 'Bad',
      order: 0
    });
    const unknownDeck = await request(app).post('/decks/deck_1234567890/slides').send({
      kind: 'cover',
      title: 'Bad',
      body: 'Bad'
    });
    const unknownSlide = await request(app).patch(`/decks/${deck.id}/slides/sld_1234567890`).send({ title: 'Nope' });

    expect(invalidKind.status).toBe(400);
    expect(invalidOrder.status).toBe(400);
    expect(unknownDeck.status).toBe(404);
    expect(unknownSlide.status).toBe(404);
    db.close();
  });

  it('rejects order gaps during insert and reorder', async () => {
    const { app, db } = createTestApp();
    const deck = await createDeck(app);
    const slide = await createSlide(app, deck.id, { title: 'One' });

    const insertGap = await request(app).post(`/decks/${deck.id}/slides`).send({
      kind: 'cover',
      title: 'Gap',
      body: 'Gap',
      order: 3
    });
    const patchGap = await request(app).patch(`/decks/${deck.id}/slides/${slide.id}`).send({ order: 2 });

    expect(insertGap.status).toBe(400);
    expect(patchGap.status).toBe(400);
    db.close();
  });
});
