import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import History from '../components/History';
import type { HistoryEntry } from '@calc/shared/types/index';

function makeEntry(
  id: string,
  operation: string,
  operands: number[],
  result: number,
): HistoryEntry {
  return { id, operation, operands, result, timestamp: new Date().toISOString() };
}

describe('History', () => {
  const onUse = vi.fn();
  const onClear = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows empty state message when entries is empty', () => {
    render(<History entries={[]} onUse={onUse} onClear={onClear} />);
    expect(screen.getByText(/no calculations yet/i)).toBeInTheDocument();
  });

  it('renders a list item for each entry', () => {
    const entries = [
      makeEntry('1', '+', [2, 3], 5),
      makeEntry('2', 'sin', [90], 1),
    ];
    render(<History entries={entries} onUse={onUse} onClear={onClear} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('renders binary operation expression as "a op b"', () => {
    const entries = [makeEntry('1', '+', [2, 3], 5)];
    render(<History entries={entries} onUse={onUse} onClear={onClear} />);
    expect(screen.getByText('2 + 3')).toBeInTheDocument();
  });

  it('renders unary operation expression as "fn(value)"', () => {
    const entries = [makeEntry('1', 'sin', [90], 1)];
    render(<History entries={entries} onUse={onUse} onClear={onClear} />);
    expect(screen.getByText('sin(90)')).toBeInTheDocument();
  });

  it('clicking Use calls onUse with entry result', async () => {
    const user = userEvent.setup();
    const entries = [makeEntry('1', '+', [2, 3], 5)];
    render(<History entries={entries} onUse={onUse} onClear={onClear} />);
    await user.click(screen.getByLabelText(/use result 5/i));
    expect(onUse).toHaveBeenCalledWith(5);
    expect(onUse).toHaveBeenCalledTimes(1);
  });

  it('clicking Clear button calls onClear', async () => {
    const user = userEvent.setup();
    const entries = [makeEntry('1', '+', [2, 3], 5)];
    render(<History entries={entries} onUse={onUse} onClear={onClear} />);
    await user.click(screen.getByLabelText('clear history'));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('Clear button is not shown when entries is empty', () => {
    render(<History entries={[]} onUse={onUse} onClear={onClear} />);
    expect(screen.queryByLabelText('clear history')).not.toBeInTheDocument();
  });

  it('does not show empty state when entries are present', () => {
    const entries = [makeEntry('1', '+', [1, 1], 2)];
    render(<History entries={entries} onUse={onUse} onClear={onClear} />);
    expect(screen.queryByText(/no calculations yet/i)).not.toBeInTheDocument();
  });
});
