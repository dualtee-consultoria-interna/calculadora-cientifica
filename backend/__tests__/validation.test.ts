import request from 'supertest';
import app from '../src/app';

describe('Input Validation Tests', () => {
  describe('POST /api/calc/add', () => {
    it('400 when a is a string', async () => {
      const res = await request(app).post('/api/calc/add').send({ a: 'abc', b: 4 });
      expect(res.status).toBe(400);
      expect(typeof res.body.error).toBe('string');
    });

    it('400 when b is null (serialized as null in JSON)', async () => {
      const res = await request(app).post('/api/calc/add').send({ a: 1, b: null });
      expect(res.status).toBe(400);
    });

    it('400 when a is missing', async () => {
      const res = await request(app).post('/api/calc/add').send({ b: 4 });
      expect(res.status).toBe(400);
    });

    it('400 for NaN (becomes null in JSON serialization)', async () => {
      const body = JSON.parse(JSON.stringify({ a: NaN, b: 4 }));
      const res = await request(app).post('/api/calc/add').send(body);
      expect(res.status).toBe(400);
    });

    it('400 for Infinity (becomes null in JSON serialization)', async () => {
      const body = JSON.parse(JSON.stringify({ a: Infinity, b: 4 }));
      const res = await request(app).post('/api/calc/add').send(body);
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/calc/subtract', () => {
    it('400 when a is a string', async () => {
      const res = await request(app).post('/api/calc/subtract').send({ a: 'x', b: 4 });
      expect(res.status).toBe(400);
    });

    it('400 when b is missing', async () => {
      const res = await request(app).post('/api/calc/subtract').send({ a: 1 });
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/calc/multiply', () => {
    it('400 when b is null', async () => {
      const res = await request(app).post('/api/calc/multiply').send({ a: 1, b: null });
      expect(res.status).toBe(400);
    });

    it('400 for NaN in a', async () => {
      const body = JSON.parse(JSON.stringify({ a: NaN, b: 4 }));
      const res = await request(app).post('/api/calc/multiply').send(body);
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/calc/divide', () => {
    it('400 when a is a string', async () => {
      const res = await request(app).post('/api/calc/divide').send({ a: 'foo', b: 2 });
      expect(res.status).toBe(400);
    });

    it('400 for Infinity in b', async () => {
      const body = JSON.parse(JSON.stringify({ a: 1, b: Infinity }));
      const res = await request(app).post('/api/calc/divide').send(body);
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/sci/sin', () => {
    it('400 for invalid unit value', async () => {
      const res = await request(app).post('/api/sci/sin').send({ value: 90, unit: 'invalid' });
      expect(res.status).toBe(400);
      expect(typeof res.body.error).toBe('string');
    });

    it('400 for missing value', async () => {
      const res = await request(app).post('/api/sci/sin').send({ unit: 'deg' });
      expect(res.status).toBe(400);
    });

    it('400 for NaN value', async () => {
      const body = JSON.parse(JSON.stringify({ value: NaN, unit: 'deg' }));
      const res = await request(app).post('/api/sci/sin').send(body);
      expect(res.status).toBe(400);
    });

    it('400 for Infinity value', async () => {
      const body = JSON.parse(JSON.stringify({ value: Infinity, unit: 'deg' }));
      const res = await request(app).post('/api/sci/sin').send(body);
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/sci/cos', () => {
    it('400 for invalid unit', async () => {
      const res = await request(app).post('/api/sci/cos').send({ value: 0, unit: 'xyz' });
      expect(res.status).toBe(400);
    });

    it('400 for string value', async () => {
      const res = await request(app).post('/api/sci/cos').send({ value: 'zero', unit: 'deg' });
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/sci/sqrt', () => {
    it('400 for string value', async () => {
      const res = await request(app).post('/api/sci/sqrt').send({ value: 'nine' });
      expect(res.status).toBe(400);
    });

    it('400 for null value', async () => {
      const res = await request(app).post('/api/sci/sqrt').send({ value: null });
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/sci/log', () => {
    it('400 for missing value', async () => {
      const res = await request(app).post('/api/sci/log').send({});
      expect(res.status).toBe(400);
    });

    it('400 for NaN value', async () => {
      const body = JSON.parse(JSON.stringify({ value: NaN }));
      const res = await request(app).post('/api/sci/log').send(body);
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/sci/power', () => {
    it('400 when b is missing', async () => {
      const res = await request(app).post('/api/sci/power').send({ a: 2 });
      expect(res.status).toBe(400);
    });

    it('400 when a is a string', async () => {
      const res = await request(app).post('/api/sci/power').send({ a: 'two', b: 3 });
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/history', () => {
    it('400 for missing operation', async () => {
      const res = await request(app)
        .post('/api/history')
        .send({ operands: [1, 2], result: 3 });
      expect(res.status).toBe(400);
    });

    it('400 for empty operation string', async () => {
      const res = await request(app)
        .post('/api/history')
        .send({ operation: '', operands: [1, 2], result: 3 });
      expect(res.status).toBe(400);
    });

    it('400 for missing result', async () => {
      const res = await request(app)
        .post('/api/history')
        .send({ operation: '+', operands: [1, 2] });
      expect(res.status).toBe(400);
    });
  });
});
