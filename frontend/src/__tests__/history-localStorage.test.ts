import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useCalculator } from '../hooks/useCalculator';
import type { HistoryEntry } from '@calc/shared/types/index';

vi.mock('../services/api', () => ({
  ApiService: {
    getHistory: vi.fn().mockRejectedValue(new Error('offline')),
    addHistory: vi.fn().mockRejectedValue(new Error('offline')),
    clearHistory: vi.fn().mockRejectedValue(new Error('offline')),
  },
}));

function makeStoredEntry(id: string): HistoryEntry {
  return {
    id,
    operation: '+',
    operands: [1, 2],
    result: 3,
    timestamp: new Date().toISOString(),
  };
}

describe('History — localStorage persistence', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('restores history from localStorage when API is unavailable', async () => {
    const stored = [makeStoredEntry('entry-1')];
    localStorage.setItem('calc_history', JSON.stringify(stored));

    const { result } = renderHook(() => useCalculator());

    await waitFor(() => {
      expect(result.current.history).toEqual(stored);
    });
  });

  it('persists empty history to localStorage after clear', async () => {
    const { result } = renderHook(() => useCalculator());

    act(() => { result.current.handleClearHistory(); });

    await waitFor(() => {
      const stored = JSON.parse(localStorage.getItem('calc_history') ?? '[]') as unknown[];
      expect(stored).toEqual([]);
    });
  });

  it('restores angle unit "rad" from localStorage', () => {
    localStorage.setItem('calc_angle_unit', 'rad');
    const { result } = renderHook(() => useCalculator());
    expect(result.current.angleUnit).toBe('rad');
  });

  it('restores angle unit "grad" from localStorage', () => {
    localStorage.setItem('calc_angle_unit', 'grad');
    const { result } = renderHook(() => useCalculator());
    expect(result.current.angleUnit).toBe('grad');
  });

  it('defaults to "deg" when localStorage has no angle unit', () => {
    const { result } = renderHook(() => useCalculator());
    expect(result.current.angleUnit).toBe('deg');
  });

  it('saves new angle unit to localStorage', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => { result.current.setAngleUnit('rad'); });
    expect(localStorage.getItem('calc_angle_unit')).toBe('rad');
  });

  it('falls back to empty array when localStorage calc_history is invalid JSON', () => {
    localStorage.setItem('calc_history', 'not-json');
    const { result } = renderHook(() => useCalculator());
    expect(result.current.history).toEqual([]);
  });
});
