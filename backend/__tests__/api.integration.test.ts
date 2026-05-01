import request from 'supertest';
import app from '../src/app';
import { historyService } from '../src/services/history';

beforeEach(() => {
  historyService.clear();
});

describe('GET /health', () => {
  it('returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('POST /api/calc/add', () => {
  it('returns sum of two numbers', async () => {
    const res = await request(app).post('/api/calc/add').send({ a: 3, b: 4 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 7 });
  });

  it('handles floating-point inputs', async () => {
    const res = await request(app).post('/api/calc/add').send({ a: 0.1, b: 0.2 });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(0.3);
  });

  it('returns 400 when a is missing', async () => {
    const res = await request(app).post('/api/calc/add').send({ b: 4 });
    expect(res.status).toBe(400);
    expect(typeof res.body.error).toBe('string');
  });

  it('returns 400 when a is a string', async () => {
    const res = await request(app).post('/api/calc/add').send({ a: 'foo', b: 4 });
    expect(res.status).toBe(400);
    expect(typeof res.body.error).toBe('string');
  });
});

describe('POST /api/calc/subtract', () => {
  it('returns difference', async () => {
    const res = await request(app).post('/api/calc/subtract').send({ a: 10, b: 3 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 7 });
  });

  it('returns 400 when b is missing', async () => {
    const res = await request(app).post('/api/calc/subtract').send({ a: 10 });
    expect(res.status).toBe(400);
  });
});

describe('POST /api/calc/multiply', () => {
  it('returns product', async () => {
    const res = await request(app).post('/api/calc/multiply').send({ a: 6, b: 7 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 42 });
  });

  it('returns 400 when a is null', async () => {
    const res = await request(app).post('/api/calc/multiply').send({ a: null, b: 7 });
    expect(res.status).toBe(400);
  });
});

describe('POST /api/calc/divide', () => {
  it('returns quotient', async () => {
    const res = await request(app).post('/api/calc/divide').send({ a: 10, b: 2 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('returns 500 for division by zero', async () => {
    const res = await request(app).post('/api/calc/divide').send({ a: 10, b: 0 });
    expect(res.status).toBe(500);
    expect(typeof res.body.error).toBe('string');
  });

  it('returns 400 for string input', async () => {
    const res = await request(app).post('/api/calc/divide').send({ a: 'x', b: 0 });
    expect(res.status).toBe(400);
  });
});

describe('POST /api/sci/sin', () => {
  it('sin(90, deg) ≈ 1', async () => {
    const res = await request(app).post('/api/sci/sin').send({ value: 90, unit: 'deg' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBeCloseTo(1, 10);
  });

  it('returns 400 for missing unit', async () => {
    const res = await request(app).post('/api/sci/sin').send({ value: 90 });
    expect(res.status).toBe(400);
  });

  it('returns 400 for invalid unit', async () => {
    const res = await request(app).post('/api/sci/sin').send({ value: 90, unit: 'turn' });
    expect(res.status).toBe(400);
  });
});

describe('POST /api/sci/cos', () => {
  it('cos(0, deg) = 1', async () => {
    const res = await request(app).post('/api/sci/cos').send({ value: 0, unit: 'deg' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBeCloseTo(1, 10);
  });

  it('returns 400 for missing value', async () => {
    const res = await request(app).post('/api/sci/cos').send({ unit: 'deg' });
    expect(res.status).toBe(400);
  });
});

describe('POST /api/sci/tan', () => {
  it('tan(45, deg) ≈ 1', async () => {
    const res = await request(app).post('/api/sci/tan').send({ value: 45, unit: 'deg' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBeCloseTo(1, 10);
  });

  it('returns 400 for non-numeric value', async () => {
    const res = await request(app).post('/api/sci/tan').send({ value: 'ninety', unit: 'deg' });
    expect(res.status).toBe(400);
  });
});

describe('POST /api/sci/sqrt', () => {
  it('sqrt(9) = 3', async () => {
    const res = await request(app).post('/api/sci/sqrt').send({ value: 9 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 3 });
  });

  it('returns 500 for negative input', async () => {
    const res = await request(app).post('/api/sci/sqrt').send({ value: -1 });
    expect(res.status).toBe(500);
    expect(typeof res.body.error).toBe('string');
  });

  it('returns 400 for missing value', async () => {
    const res = await request(app).post('/api/sci/sqrt').send({});
    expect(res.status).toBe(400);
  });
});

describe('POST /api/sci/log', () => {
  it('log(1) = 0', async () => {
    const res = await request(app).post('/api/sci/log').send({ value: 1 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 0 });
  });

  it('returns 500 for non-positive input', async () => {
    const res = await request(app).post('/api/sci/log').send({ value: -1 });
    expect(res.status).toBe(500);
    expect(typeof res.body.error).toBe('string');
  });
});

describe('POST /api/sci/power', () => {
  it('2^8 = 256', async () => {
    const res = await request(app).post('/api/sci/power').send({ a: 2, b: 8 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 256 });
  });

  it('returns 400 for missing b', async () => {
    const res = await request(app).post('/api/sci/power').send({ a: 2 });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/history — empty', () => {
  it('returns empty array when no history', async () => {
    const res = await request(app).get('/api/history');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe('POST /api/history', () => {
  it('creates and returns a history entry with 201', async () => {
    const res = await request(app)
      .post('/api/history')
      .send({ operation: '+', operands: [2, 3], result: 5 });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ operation: '+', operands: [2, 3], result: 5 });
    expect(typeof res.body.id).toBe('string');
    expect(typeof res.body.timestamp).toBe('string');
  });

  it('returns 400 for missing operation field', async () => {
    const res = await request(app)
      .post('/api/history')
      .send({ operands: [2, 3], result: 5 });
    expect(res.status).toBe(400);
  });
});

describe('History flow: GET empty → POST → GET with data → DELETE', () => {
  it('full CRUD cycle', async () => {
    let res = await request(app).get('/api/history');
    expect(res.body).toEqual([]);

    res = await request(app)
      .post('/api/history')
      .send({ operation: '×', operands: [6, 7], result: 42 });
    expect(res.status).toBe(201);

    res = await request(app).get('/api/history');
    expect(res.body).toHaveLength(1);
    expect(res.body[0].result).toBe(42);

    res = await request(app).delete('/api/history');
    expect(res.status).toBe(204);

    res = await request(app).get('/api/history');
    expect(res.body).toEqual([]);
  });
});
