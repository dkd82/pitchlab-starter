import { createDatabase } from './db/client.js';
import { seedDatabase } from '../data/seed.js';

const db = createDatabase();

try {
  seedDatabase(db);
} finally {
  db.close();
}
