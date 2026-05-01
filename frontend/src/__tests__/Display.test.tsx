import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Display from '../components/Display';

describe('Display', () => {
  it('renders "0" for empty currentInput', () => {
    render(<Display currentInput="" previousInput="" operator={null} error={null} />);
    expect(screen.getByLabelText(/current value/i)).toHaveTextContent('0');
  });

  it('renders "0" when currentInput is "0"', () => {
    render(<Display currentInput="0" previousInput="" operator={null} error={null} />);
    expect(screen.getByLabelText(/current value/i)).toHaveTextContent('0');
  });

  it('renders the numeric input value', () => {
    render(<Display currentInput="42" previousInput="" operator={null} error={null} />);
    expect(screen.getByLabelText(/current value/i)).toHaveTextContent('42');
  });

  it('renders scientific notation for very small numbers (< 0.0001)', () => {
    render(<Display currentInput="0.000001" previousInput="" operator={null} error={null} />);
    const el = screen.getByLabelText(/current value/i);
    expect(el.textContent).toMatch(/e/);
  });

  it('renders scientific notation for numbers with more than 12 digits', () => {
    render(<Display currentInput="1234567890123" previousInput="" operator={null} error={null} />);
    const el = screen.getByLabelText(/current value/i);
    expect(el.textContent).toMatch(/e/);
  });

  it('renders previous expression when previousInput and operator are set', () => {
    render(<Display currentInput="3" previousInput="5" operator="+" error={null} />);
    const expr = screen.getByLabelText(/previous expression/i);
    expect(expr.textContent).toContain('5');
    expect(expr.textContent).toContain('+');
  });

  it('previous expression is empty when no operator', () => {
    render(<Display currentInput="3" previousInput="5" operator={null} error={null} />);
    const expr = screen.getByLabelText(/previous expression/i);
    expect(expr.textContent).toBe('');
  });

  it('renders error message when error prop is provided', () => {
    render(<Display currentInput="0" previousInput="" operator={null} error="Division by zero" />);
    expect(screen.getByLabelText(/error/i)).toHaveTextContent('Division by zero');
  });

  it('shows error in aria-label when error is set', () => {
    render(<Display currentInput="0" previousInput="" operator={null} error="Some error" />);
    const el = screen.getByLabelText(/error: Some error/i);
    expect(el).toBeInTheDocument();
  });
});
