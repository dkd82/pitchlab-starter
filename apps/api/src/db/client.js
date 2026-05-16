import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bootstrapSchema } from './schema.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultDbPath = path.resolve(__dirname, '../../data/pitchlab.db');

export function createDatabase(options = {}) {
  const dbPath = options.dbPath || process.env.PITCHLAB_DB_PATH || defaultDbPath;

  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new Database(dbPath);
  db.pragma('foreign_keys = ON');
  bootstrapSchema(db);
  return db;
}
