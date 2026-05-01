import request from 'supertest';
import app from '../src/app';
import { HistoryService, historyService } from '../src/services/history';
import type { HistoryEntry } from '@calc/shared';

function makeEntry(id: string, operation = '+', operands = [1, 2], result = 3): HistoryEntry {
  return { id, operation, operands, result, timestamp: new Date().toISOString() };
}

describe('HistoryService — unit tests', () => {
  let svc: HistoryService;

  beforeEach(() => {
    svc = new HistoryService();
  });

  it('add() stores an entry', () => {
    svc.add(makeEntry('1'));
    expect(svc.getAll()).toHaveLength(1);
  });

  it('getAll() returns newest entry first', () => {
    svc.add(makeEntry('1'));
    svc.add(makeEntry('2'));
    const all = svc.getAll();
    expect(all[0].id).toBe('2');
    expect(all[1].id).toBe('1');
  });

  it('clear() empties the list', () => {
    svc.add(makeEntry('1'));
    svc.clear();
    expect(svc.getAll()).toHaveLength(0);
  });

  it('FIFO limit: adding 101 entries removes the oldest (id "0")', () => {
    for (let i = 0; i < 100; i++) {
      svc.add(makeEntry(String(i)));
    }
    expect(svc.getAll()).toHaveLength(100);

    svc.add(makeEntry('100'));

    const all = svc.getAll();
    expect(all).toHaveLength(100);
    const ids = all.map(e => e.id);
    expect(ids).not.toContain('0');
    expect(ids[0]).toBe('100');
  });

  it('getAll() returns a copy — mutations do not affect internal state', () => {
    svc.add(makeEntry('a'));
    const copy = svc.getAll();
    copy.pop();
    expect(svc.getAll()).toHaveLength(1);
  });
});

describe('History API integration', () => {
  beforeEach(() => {
    historyService.clear();
  });

  it('POST /api/history saves entry and returns 201', async () => {
    const res = await request(app)
      .post('/api/history')
      .send({ operation: '+', operands: [1, 2], result: 3 });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ operation: '+', operands: [1, 2], result: 3 });
    expect(typeof res.body.id).toBe('string');
    expect(typeof res.body.timestamp).toBe('string');
  });

  it('GET /api/history returns the saved entry', async () => {
    await request(app)
      .post('/api/history')
      .send({ operation: 'sin', operands: [90], result: 1 });

    const res = await request(app).get('/api/history');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0]).toMatchObject({ operation: 'sin', result: 1 });
  });

  it('DELETE /api/history clears all entries', async () => {
    await request(app)
      .post('/api/history')
      .send({ operation: '+', operands: [3, 4], result: 7 });

    const del = await request(app).delete('/api/history');
    expect(del.status).toBe(204);

    const res = await request(app).get('/api/history');
    expect(res.body).toEqual([]);
  });

  it('returns newest entries first', async () => {
    await request(app)
      .post('/api/history')
      .send({ operation: '+', operands: [1, 2], result: 3 });
    await request(app)
      .post('/api/history')
      .send({ operation: '×', operands: [5, 5], result: 25 });

    const res = await request(app).get('/api/history');
    expect(res.body[0].result).toBe(25);
    expect(res.body[1].result).toBe(3);
  });
});
