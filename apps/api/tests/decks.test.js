import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createTestApp } from './helpers.js';

const validDeck = {
  title: 'Acme Robotics',
  audience: 'Seed investors',
  style: 'vc'
};

async function createDeck(app, overrides = {}) {
  const res = await request(app).post('/decks').send({ ...validDeck, ...overrides });
  expect(res.status).toBe(201);
  return res.body;
}

describe('decks API', () => {
  it('creates a deck with the documented response shape', async () => {
    const { app, db } = createTestApp();

    const res = await request(app).post('/decks').send(validDeck);

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      title: validDeck.title,
      audience: validDeck.audience,
      style: validDeck.style,
      slides: []
    });
    expect(res.body.id).toMatch(/^deck_[A-Za-z0-9_-]{10}$/);
    expect(new Date(res.body.createdAt).toString()).not.toBe('Invalid Date');
    db.close();
  });

  it('rejects invalid deck bodies', async () => {
    const { app, db } = createTestApp();

    const res = await request(app).post('/decks').send({ title: '', audience: 'VCs', style: 'wrong' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('invalid_body');
    db.close();
  });

  it('lists decks without slides', async () => {
    const { app, db } = createTestApp();

    const deck = await createDeck(app);
    await request(app).post(`/decks/${deck.id}/slides`).send({
      kind: 'cover',
      title: 'Cover',
      body: 'Hello'
    });

    const res = await request(app).get('/decks');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0]).not.toHaveProperty('slides');
    expect(res.body[0]).toMatchObject({
      id: deck.id,
      title: validDeck.title
    });
    db.close();
  });

  it('returns deck details with slides sorted by positive order', async () => {
    const { app, db } = createTestApp();
    const deck = await createDeck(app);

    await request(app).post(`/decks/${deck.id}/slides`).send({
      kind: 'solution',
      title: 'Solution',
      body: 'Second'
    });
    await request(app).post(`/decks/${deck.id}/slides`).send({
      kind: 'problem',
      title: 'Problem',
      body: 'First',
      order: 1
    });

    const res = await request(app).get(`/decks/${deck.id}`);

    expect(res.status).toBe(200);
    expect(res.body.slides.map((slide) => slide.title)).toEqual(['Problem', 'Solution']);
    expect(res.body.slides.map((slide) => slide.order)).toEqual([1, 2]);
    db.close();
  });

  it('deletes a deck and cascades its slides', async () => {
    const { app, db } = createTestApp();
    const deck = await createDeck(app);
    await request(app).post(`/decks/${deck.id}/slides`).send({
      kind: 'cover',
      title: 'Cover',
      body: 'Hello'
    });

    const deleteRes = await request(app).delete(`/decks/${deck.id}`);
    const getRes = await request(app).get(`/decks/${deck.id}`);
    const slideCount = db.prepare('SELECT COUNT(*) AS count FROM slides').get().count;

    expect(deleteRes.status).toBe(204);
    expect(getRes.status).toBe(404);
    expect(slideCount).toBe(0);
    db.close();
  });

  it('returns 404 for an unknown valid deck id', async () => {
    const { app, db } = createTestApp();

    const res = await request(app).get('/decks/deck_1234567890');

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('not_found');
    db.close();
  });
});
