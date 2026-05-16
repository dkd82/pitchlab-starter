import { describe, expect, it } from 'vitest';
import { createDatabase } from '../src/db/client.js';
import { seedDatabase } from '../data/seed.js';

describe('seed data', () => {
  it('creates the deterministic demo decks with positive slide order', () => {
    const db = createDatabase({ dbPath: ':memory:' });

    seedDatabase(db);
    seedDatabase(db);

    const decks = db.prepare('SELECT title FROM decks ORDER BY created_at ASC').all();
    const slides = db.prepare('SELECT deck_id, slide_order FROM slides ORDER BY deck_id, slide_order').all();

    expect(decks.map((deck) => deck.title)).toEqual([
      'PitchLab Demo VC',
      'Board Q1',
      'ONG ImpactCare'
    ]);
    expect(slides).toHaveLength(6);
    expect(slides.every((slide) => slide.slide_order > 0)).toBe(true);

    db.close();
  });
});
