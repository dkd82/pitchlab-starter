import { createDatabase } from '../src/db/client.js';
import { createApp } from '../src/server.js';

export function createTestApp() {
  const db = createDatabase({ dbPath: ':memory:' });
  const app = createApp({ db });

  return { app, db };
}
