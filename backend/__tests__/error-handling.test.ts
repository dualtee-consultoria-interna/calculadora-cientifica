import request from 'supertest';
import app from '../src/app';
import { historyService } from '../src/services/history';

beforeEach(() => {
  historyService.clear();
});

describe('Error Handling Tests', () => {
  describe('Error response shape: { error: string }', () => {
    it('validation error from calc/add returns { error: string }', async () => {
      const res = await request(app).post('/api/calc/add').send({ a: 'x', b: 2 });
      expect(res.status).toBe(400);
      expect(typeof res.body.error).toBe('string');
      expect(res.body.error.length).toBeGreaterThan(0);
    });

    it('divide by zero returns { error: string }', async () => {
      const res = await request(app).post('/api/calc/divide').send({ a: 5, b: 0 });
      expect(res.status).toBe(500);
      expect(typeof res.body.error).toBe('string');
    });

    it('sqrt of negative returns { error: string }', async () => {
      const res = await request(app).post('/api/sci/sqrt').send({ value: -4 });
      expect(res.status).toBe(500);
      expect(typeof res.body.error).toBe('string');
    });

    it('log(0) returns { error: string }', async () => {
      const res = await request(app).post('/api/sci/log').send({ value: 0 });
      expect(res.status).toBe(500);
      expect(typeof res.body.error).toBe('string');
    });

    it('log(-5) returns { error: string }', async () => {
      const res = await request(app).post('/api/sci/log').send({ value: -5 });
      expect(res.status).toBe(500);
      expect(typeof res.body.error).toBe('string');
    });
  });

  describe('404 for unknown routes', () => {
    it('GET /api/unknown returns 404 with { error: string }', async () => {
      const res = await request(app).get('/api/unknown');
      expect(res.status).toBe(404);
      expect(typeof res.body.error).toBe('string');
    });

    it('POST /api/nonexistent returns 404', async () => {
      const res = await request(app).post('/api/nonexistent').send({});
      expect(res.status).toBe(404);
      expect(typeof res.body.error).toBe('string');
    });

    it('DELETE /api/calc/add returns 404', async () => {
      const res = await request(app).delete('/api/calc/add');
      expect(res.status).toBe(404);
    });
  });

  describe('400 for validation errors', () => {
    it('missing fields for add returns 400', async () => {
      const res = await request(app).post('/api/calc/add').send({});
      expect(res.status).toBe(400);
      expect(typeof res.body.error).toBe('string');
    });

    it('invalid unit for sin returns 400', async () => {
      const res = await request(app).post('/api/sci/sin').send({ value: 90, unit: 'bad' });
      expect(res.status).toBe(400);
      expect(typeof res.body.error).toBe('string');
    });

    it('string values for subtract returns 400', async () => {
      const res = await request(app).post('/api/calc/subtract').send({ a: 'x', b: 'y' });
      expect(res.status).toBe(400);
      expect(typeof res.body.error).toBe('string');
    });
  });

  describe('Error messages do not expose stack traces or internal paths', () => {
    it('divide by zero message has no stack trace', async () => {
      const res = await request(app).post('/api/calc/divide').send({ a: 1, b: 0 });
      expect(res.body.error).not.toMatch(/\s+at\s+/);
    });

    it('sqrt negative message has no stack trace', async () => {
      const res = await request(app).post('/api/sci/sqrt').send({ value: -1 });
      expect(res.body.error).not.toMatch(/\s+at\s+/);
    });

    it('log(0) message has no stack trace', async () => {
      const res = await request(app).post('/api/sci/log').send({ value: 0 });
      expect(res.body.error).not.toMatch(/\s+at\s+/);
    });

    it('error message does not expose /tmp file paths', async () => {
      const res = await request(app).post('/api/sci/sqrt').send({ value: -4 });
      expect(res.body.error).not.toMatch(/\/tmp\//);
      expect(res.body.error).not.toMatch(/src[/\\]/);
    });

    it('error message does not expose node_modules paths', async () => {
      const res = await request(app).post('/api/calc/divide').send({ a: 9, b: 0 });
      expect(res.body.error).not.toMatch(/node_modules/);
    });
  });
});
