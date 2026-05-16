const seedDecks = [
  {
    id: 'deck_demo000001',
    title: 'PitchLab Demo VC',
    audience: 'Seed investors',
    style: 'vc',
    createdAt: '2026-05-15T10:00:00.000Z',
    slides: [
      {
        id: 'sld_demo000001',
        kind: 'cover',
        title: 'PitchLab Demo VC',
        body: '# PitchLab Demo VC\n\nInvestor-ready deck authoring.',
        notes: 'Open with product vision.',
        order: 1
      },
      {
        id: 'sld_demo000002',
        kind: 'problem',
        title: 'Deck creation is too slow',
        body: 'Founders lose hours turning raw strategy into a crisp investor story.',
        notes: null,
        order: 2
      }
    ]
  },
  {
    id: 'deck_demo000002',
    title: 'Board Q1',
    audience: 'Corporate board',
    style: 'corporate',
    createdAt: '2026-05-15T11:00:00.000Z',
    slides: [
      {
        id: 'sld_demo000003',
        kind: 'cover',
        title: 'Board Q1',
        body: '# Board Q1\n\nQuarterly operating review.',
        notes: 'Keep the tone concise and factual.',
        order: 1
      },
      {
        id: 'sld_demo000004',
        kind: 'traction',
        title: 'Q1 momentum',
        body: '- Pipeline quality improved\n- Enterprise retention stayed strong\n- Expansion deals accelerated',
        notes: null,
        order: 2
      }
    ]
  },
  {
    id: 'deck_demo000003',
    title: 'ONG ImpactCare',
    audience: 'Impact donors',
    style: 'social',
    createdAt: '2026-05-15T12:00:00.000Z',
    slides: [
      {
        id: 'sld_demo000005',
        kind: 'cover',
        title: 'ONG ImpactCare',
        body: '# ONG ImpactCare\n\nScaling care access for underserved communities.',
        notes: 'Lead with mission and measurable outcomes.',
        order: 1
      },
      {
        id: 'sld_demo000006',
        kind: 'ask',
        title: 'Funding ask',
        body: 'We are seeking support to expand regional care programs and field operations.',
        notes: null,
        order: 2
      }
    ]
  }
];

export function seedDatabase(db) {
  const seedDeckIds = seedDecks.map((deck) => deck.id);
  const placeholders = seedDeckIds.map(() => '?').join(', ');

  const runSeed = db.transaction(() => {
    db.prepare(`DELETE FROM decks WHERE id IN (${placeholders})`).run(...seedDeckIds);

    const insertDeck = db.prepare(`
      INSERT INTO decks (id, title, audience, style, created_at)
      VALUES (@id, @title, @audience, @style, @createdAt)
    `);
    const insertSlide = db.prepare(`
      INSERT INTO slides (id, deck_id, kind, title, body, notes, slide_order)
      VALUES (@id, @deckId, @kind, @title, @body, @notes, @order)
    `);

    for (const deck of seedDecks) {
      insertDeck.run(deck);
      for (const slide of deck.slides) {
        insertSlide.run({ ...slide, deckId: deck.id });
      }
    }
  });

  runSeed();
  return seedDecks.map((deck) => ({
    id: deck.id,
    title: deck.title,
    audience: deck.audience,
    style: deck.style,
    createdAt: deck.createdAt
  }));
}

export { seedDecks };
