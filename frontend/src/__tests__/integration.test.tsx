import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

vi.mock('../services/api', () => ({
  ApiService: {
    add: vi.fn(),
    subtract: vi.fn(),
    multiply: vi.fn(),
    divide: vi.fn(),
    sin: vi.fn(),
    cos: vi.fn(),
    tan: vi.fn(),
    sqrt: vi.fn(),
    log: vi.fn(),
    power: vi.fn(),
    getHistory: vi.fn().mockResolvedValue([]),
    addHistory: vi.fn(),
    clearHistory: vi.fn().mockResolvedValue(undefined),
  },
}));

function makeHistoryEntry(op: string, operands: number[], result: number) {
  return { id: 'mock-id', operation: op, operands, result, timestamp: new Date().toISOString() };
}

describe('App — integration tests', () => {
  beforeEach(async () => {
    localStorage.clear();
    vi.clearAllMocks();

    const { ApiService } = await import('../services/api');
    vi.mocked(ApiService.getHistory).mockResolvedValue([]);
    vi.mocked(ApiService.addHistory).mockResolvedValue(
      makeHistoryEntry('+', [5, 3], 8),
    );
  });

  it('5 + 3 = → ApiService.add(5,3) called, Display shows "8"', async () => {
    const user = userEvent.setup();
    const { ApiService } = await import('../services/api');
    vi.mocked(ApiService.add).mockResolvedValue({ result: 8 });

    render(<App />);

    await user.click(screen.getByLabelText('5'));
    await user.click(screen.getByLabelText('add'));
    await user.click(screen.getByLabelText('3'));
    await user.click(screen.getByLabelText('equals'));

    await waitFor(() => {
      expect(ApiService.add).toHaveBeenCalledWith(5, 3);
    });

    await waitFor(() => {
      expect(screen.getByLabelText(/current value: 8/i)).toBeInTheDocument();
    });
  });

  it('ApiService.add throws → Display shows error, app does not crash', async () => {
    const user = userEvent.setup();
    const { ApiService } = await import('../services/api');
    vi.mocked(ApiService.add).mockRejectedValue(new Error('Server error'));

    render(<App />);

    await user.click(screen.getByLabelText('5'));
    await user.click(screen.getByLabelText('add'));
    await user.click(screen.getByLabelText('3'));
    await user.click(screen.getByLabelText('equals'));

    await waitFor(() => {
      expect(screen.getByLabelText(/error: Server error/i)).toBeInTheDocument();
    });

    await user.click(screen.getByLabelText('clear'));
    expect(screen.getByLabelText(/current value: 0/i)).toBeInTheDocument();
  });

  it('sin in DEG mode → ApiService.sin called with (value, "deg")', async () => {
    const user = userEvent.setup();
    const { ApiService } = await import('../services/api');
    vi.mocked(ApiService.sin).mockResolvedValue({ result: 0.7071 });
    vi.mocked(ApiService.addHistory).mockResolvedValue(
      makeHistoryEntry('sin', [45], 0.7071),
    );

    render(<App />);

    await user.click(screen.getByLabelText('4'));
    await user.click(screen.getByLabelText('5'));
    await user.click(screen.getByLabelText('sine'));

    await waitFor(() => {
      expect(ApiService.sin).toHaveBeenCalledWith(45, 'deg');
    });
  });

  it('after calculation POST history is called; clear triggers DELETE history', async () => {
    const user = userEvent.setup();
    const { ApiService } = await import('../services/api');
    vi.mocked(ApiService.add).mockResolvedValue({ result: 8 });

    render(<App />);

    await user.click(screen.getByLabelText('5'));
    await user.click(screen.getByLabelText('add'));
    await user.click(screen.getByLabelText('3'));
    await user.click(screen.getByLabelText('equals'));

    await waitFor(() => {
      expect(ApiService.addHistory).toHaveBeenCalled();
    });

    await waitFor(() => {
      expect(screen.queryByLabelText('clear history')).toBeInTheDocument();
    });

    await user.click(screen.getByLabelText('clear history'));
    expect(ApiService.clearHistory).toHaveBeenCalled();
  });
});
