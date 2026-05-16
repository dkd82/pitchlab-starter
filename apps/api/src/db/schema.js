export function bootstrapSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS decks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      audience TEXT NOT NULL,
      style TEXT NOT NULL CHECK (style IN ('vc', 'corporate', 'startup', 'social')),
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS slides (
      id TEXT PRIMARY KEY,
      deck_id TEXT NOT NULL REFERENCES decks(id) ON DELETE CASCADE,
      kind TEXT NOT NULL CHECK (
        kind IN ('cover', 'problem', 'solution', 'market', 'product', 'traction', 'team', 'ask', 'quote', 'closing')
      ),
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      notes TEXT NULL,
      slide_order INTEGER NOT NULL CHECK (slide_order > 0),
      UNIQUE (deck_id, slide_order)
    );

    CREATE INDEX IF NOT EXISTS idx_slides_deck_order ON slides(deck_id, slide_order);

    CREATE TABLE IF NOT EXISTS exports (
      id TEXT PRIMARY KEY,
      deck_id TEXT NOT NULL REFERENCES decks(id) ON DELETE CASCADE,
      format TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
}
