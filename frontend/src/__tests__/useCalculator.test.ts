import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCalculator } from '../hooks/useCalculator';

vi.mock('../services/api', () => ({
  ApiService: {
    add: vi.fn().mockResolvedValue({ result: 8 }),
    subtract: vi.fn().mockResolvedValue({ result: 2 }),
    multiply: vi.fn().mockResolvedValue({ result: 15 }),
    divide: vi.fn().mockResolvedValue({ result: 5 }),
    sin: vi.fn().mockResolvedValue({ result: 1 }),
    cos: vi.fn().mockResolvedValue({ result: 0 }),
    tan: vi.fn().mockResolvedValue({ result: 1 }),
    sqrt: vi.fn().mockResolvedValue({ result: 3 }),
    log: vi.fn().mockResolvedValue({ result: 0 }),
    power: vi.fn().mockResolvedValue({ result: 8 }),
    getHistory: vi.fn().mockResolvedValue([]),
    addHistory: vi.fn().mockResolvedValue({
      id: 'mock-id',
      operation: '+',
      operands: [5, 3],
      result: 8,
      timestamp: new Date().toISOString(),
    }),
    clearHistory: vi.fn().mockResolvedValue(undefined),
  },
}));

describe('useCalculator hook', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('initial currentInput is "0"', () => {
    const { result } = renderHook(() => useCalculator());
    expect(result.current.currentInput).toBe('0');
  });

  it('handleNumber concatenates digits — "1" then "2" gives "12"', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => { result.current.handleNumber('1'); });
    expect(result.current.currentInput).toBe('1');
    act(() => { result.current.handleNumber('2'); });
    expect(result.current.currentInput).toBe('12');
  });

  it('handleNumber replaces leading zero — "0" then "5" gives "5"', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => { result.current.handleNumber('5'); });
    expect(result.current.currentInput).toBe('5');
  });

  it('handleClear resets all state to initial values', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => { result.current.handleNumber('5'); });
    act(() => { result.current.handleOperator('+'); });
    act(() => { result.current.handleClear(); });
    expect(result.current.currentInput).toBe('0');
    expect(result.current.previousInput).toBe('');
    expect(result.current.operation).toBeNull();
    expect(result.current.result).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it('handleDelete removes the last character', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => { result.current.handleNumber('1'); });
    act(() => { result.current.handleNumber('2'); });
    act(() => { result.current.handleNumber('3'); });
    act(() => { result.current.handleDelete(); });
    expect(result.current.currentInput).toBe('12');
  });

  it('handleDelete with single digit resets to "0"', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => { result.current.handleNumber('7'); });
    act(() => { result.current.handleDelete(); });
    expect(result.current.currentInput).toBe('0');
  });

  it('handleOperator sets operation and previousInput', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => { result.current.handleNumber('5'); });
    act(() => { result.current.handleOperator('+'); });
    expect(result.current.operation).toBe('+');
    expect(result.current.previousInput).toBe('5');
  });

  it('setAngleUnit changes angleUnit state', () => {
    const { result } = renderHook(() => useCalculator());
    expect(result.current.angleUnit).toBe('deg');
    act(() => { result.current.setAngleUnit('rad'); });
    expect(result.current.angleUnit).toBe('rad');
  });

  it('setAngleUnit persists value to localStorage', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => { result.current.setAngleUnit('grad'); });
    expect(localStorage.getItem('calc_angle_unit')).toBe('grad');
  });

  it('loads angleUnit from localStorage on init', () => {
    localStorage.setItem('calc_angle_unit', 'rad');
    const { result } = renderHook(() => useCalculator());
    expect(result.current.angleUnit).toBe('rad');
  });

  it('handleEquals calls ApiService.add with correct args and updates result', async () => {
    const { ApiService } = await import('../services/api');
    const { result } = renderHook(() => useCalculator());

    act(() => { result.current.handleNumber('5'); });
    act(() => { result.current.handleOperator('+'); });
    act(() => { result.current.handleNumber('3'); });

    await act(async () => {
      await result.current.handleEquals();
    });

    expect(ApiService.add).toHaveBeenCalledWith(5, 3);
    expect(result.current.currentInput).toBe('8');
  });

  it('handleEquals with no operation does nothing', async () => {
    const { result } = renderHook(() => useCalculator());
    await act(async () => { await result.current.handleEquals(); });
    expect(result.current.currentInput).toBe('0');
  });
});
