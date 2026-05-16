import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createTestApp } from './helpers.js';

describe('GET /health', () => {
  it('repond 200 avec status ok', async () => {
    const { app, db } = createTestApp();
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
    db.close();
  });

  it('autorise le frontend Vite en dev via CORS', async () => {
    const { app, db } = createTestApp();
    const res = await request(app)
      .options('/decks')
      .set('Origin', 'http://127.0.0.1:5173')
      .set('Access-Control-Request-Method', 'GET');

    expect(res.status).toBe(204);
    expect(res.headers['access-control-allow-origin']).toBe('http://127.0.0.1:5173');
    db.close();
  });
});
