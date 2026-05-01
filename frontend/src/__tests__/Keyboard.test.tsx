import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Keyboard from '../components/Keyboard';

const defaultProps = {
  onNumber: vi.fn(),
  onOperator: vi.fn(),
  onScientific: vi.fn(),
  onEquals: vi.fn(),
  onClear: vi.fn(),
  onDelete: vi.fn(),
  angleUnit: 'deg' as const,
  onAngleUnit: vi.fn(),
};

describe('Keyboard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('clicking number button 7 calls onNumber("7")', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('7'));
    expect(defaultProps.onNumber).toHaveBeenCalledWith('7');
  });

  it('clicking number button 0 calls onNumber("0")', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('0'));
    expect(defaultProps.onNumber).toHaveBeenCalledWith('0');
  });

  it('clicking decimal point calls onNumber(".")', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('decimal point'));
    expect(defaultProps.onNumber).toHaveBeenCalledWith('.');
  });

  it('clicking = calls onEquals once', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('equals'));
    expect(defaultProps.onEquals).toHaveBeenCalledTimes(1);
  });

  it('clicking C calls onClear once', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('clear'));
    expect(defaultProps.onClear).toHaveBeenCalledTimes(1);
  });

  it('clicking + calls onOperator("+")', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('add'));
    expect(defaultProps.onOperator).toHaveBeenCalledWith('+');
  });

  it('clicking ÷ calls onOperator("÷")', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('divide'));
    expect(defaultProps.onOperator).toHaveBeenCalledWith('÷');
  });

  it('clicking sin calls onScientific("sin")', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('sine'));
    expect(defaultProps.onScientific).toHaveBeenCalledWith('sin');
  });

  it('clicking √ calls onScientific("sqrt")', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('square root'));
    expect(defaultProps.onScientific).toHaveBeenCalledWith('sqrt');
  });

  it('clicking DEG angle unit calls onAngleUnit("deg")', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('angle unit deg'));
    expect(defaultProps.onAngleUnit).toHaveBeenCalledWith('deg');
  });

  it('clicking RAD angle unit calls onAngleUnit("rad")', async () => {
    const user = userEvent.setup();
    render(<Keyboard {...defaultProps} />);
    await user.click(screen.getByLabelText('angle unit rad'));
    expect(defaultProps.onAngleUnit).toHaveBeenCalledWith('rad');
  });

  it('active angleUnit has aria-pressed="true"', () => {
    render(<Keyboard {...defaultProps} angleUnit="rad" />);
    const radBtn = screen.getByLabelText('angle unit rad');
    expect(radBtn).toHaveAttribute('aria-pressed', 'true');
    const degBtn = screen.getByLabelText('angle unit deg');
    expect(degBtn).toHaveAttribute('aria-pressed', 'false');
  });
});
