const request = require('supertest');
const app = require('../src/app');

describe('API Tests', () => {
  test('GET /health should return server status', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBeDefined();
  });

  test('GET /invalid-route should return 404', async () => {
    const response = await request(app).get('/invalid-route');
    expect(response.status).toBe(404);
  });
});
