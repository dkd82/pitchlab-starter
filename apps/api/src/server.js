// apps/api/src/server.js — squelette minimal volontaire.
// Codex va l'étoffer aux TP1, TP4 et TP8. NE PAS écrire toute la logique ici à la main.
import express from 'express';

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  // TODO TP1 : GET/POST /decks, GET /decks/:id, POST /decks/:id/slides, PATCH, DELETE
  // TODO TP4 : POST /decks/:id/assistant/draft, POST /decks/:id/assistant/critique
  // TODO TP8 : POST /decks/:id/export?format=<plugin-id> (via plugin registry)

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT || 3001);
  createApp().listen(port, () => {
    console.log(`PitchLab API listening on http://localhost:${port}`);
  });
}
