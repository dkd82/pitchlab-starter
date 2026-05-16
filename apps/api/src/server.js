import express from 'express';
import { createDatabase } from './db/client.js';
import { createDeckRouter } from './routes/decks.js';

export function createApp(options = {}) {
  const app = express();
  const db = options.db || createDatabase(options);
  const allowedOrigins = new Set(['http://localhost:5173', 'http://127.0.0.1:5173']);

  app.use(express.json());
  app.use((req, res, next) => {
    const origin = req.get('origin');
    if (allowedOrigins.has(origin)) {
      res.set('Access-Control-Allow-Origin', origin);
      res.set('Vary', 'Origin');
      res.set('Access-Control-Allow-Headers', 'Content-Type');
      res.set('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
    }
    if (req.method === 'OPTIONS') return res.status(204).send();
    return next();
  });

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.use(createDeckRouter({ db }));

  // TODO TP4 : POST /decks/:id/assistant/draft, POST /decks/:id/assistant/critique
  // TODO TP8 : POST /decks/:id/export?format=<plugin-id> (via plugin registry)

  app.use((_req, res) => {
    res.status(404).json({ error: 'not_found', message: 'Route not found' });
  });

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT || 3001);
  createApp().listen(port);
}
