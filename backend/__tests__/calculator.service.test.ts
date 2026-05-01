import { CalculatorService } from '../src/services/calculator';

const svc = new CalculatorService();

describe('CalculatorService — Basic Operations', () => {
  describe('add', () => {
    it('adds two positive numbers', () => {
      expect(svc.add(2, 3)).toBe(5);
    });

    it('adds negative numbers', () => {
      expect(svc.add(-1, -2)).toBe(-3);
    });

    it('adds zero', () => {
      expect(svc.add(5, 0)).toBe(5);
    });

    it('0.1 + 0.2 equals 0.3 with Decimal.js precision', () => {
      expect(svc.add(0.1, 0.2)).toBe(0.3);
    });

    it('handles very large numbers near MAX_SAFE_INTEGER', () => {
      expect(svc.add(Number.MAX_SAFE_INTEGER, 0)).toBe(Number.MAX_SAFE_INTEGER);
    });

    it('handles very small numbers', () => {
      expect(svc.add(1e-10, 2e-10)).toBeCloseTo(3e-10, 15);
    });
  });

  describe('subtract', () => {
    it('subtracts two positive numbers', () => {
      expect(svc.subtract(10, 3)).toBe(7);
    });

    it('result is negative', () => {
      expect(svc.subtract(3, 10)).toBe(-7);
    });

    it('subtracts zero', () => {
      expect(svc.subtract(5, 0)).toBe(5);
    });

    it('subtracts same number gives zero', () => {
      expect(svc.subtract(7, 7)).toBe(0);
    });
  });

  describe('multiply', () => {
    it('multiplies two positive numbers', () => {
      expect(svc.multiply(4, 5)).toBe(20);
    });

    it('multiplies by zero', () => {
      expect(svc.multiply(100, 0)).toBe(0);
    });

    it('multiplies two negatives gives positive', () => {
      expect(svc.multiply(-3, -4)).toBe(12);
    });

    it('multiplies negative and positive', () => {
      expect(svc.multiply(-3, 4)).toBe(-12);
    });
  });

  describe('divide', () => {
    it('divides two numbers', () => {
      expect(svc.divide(10, 2)).toBe(5);
    });

    it('divides to produce a decimal', () => {
      expect(svc.divide(1, 4)).toBe(0.25);
    });

    it('throws Division by zero when b = 0', () => {
      expect(() => svc.divide(5, 0)).toThrow('Division by zero');
    });

    it('throws Division by zero when both are 0', () => {
      expect(() => svc.divide(0, 0)).toThrow('Division by zero');
    });
  });
});

describe('CalculatorService — Scientific Operations', () => {
  describe('sin', () => {
    it('sin(0, deg) = 0', () => {
      expect(svc.sin(0, 'deg')).toBeCloseTo(0, 10);
    });

    it('sin(90, deg) ≈ 1', () => {
      expect(svc.sin(90, 'deg')).toBeCloseTo(1, 10);
    });

    it('sin(PI/2, rad) ≈ 1', () => {
      expect(svc.sin(Math.PI / 2, 'rad')).toBeCloseTo(1, 10);
    });

    it('sin(100, grad) ≈ 1', () => {
      expect(svc.sin(100, 'grad')).toBeCloseTo(1, 10);
    });

    it('sin(180, deg) ≈ 0', () => {
      expect(svc.sin(180, 'deg')).toBeCloseTo(0, 10);
    });
  });

  describe('cos', () => {
    it('cos(0, deg) = 1', () => {
      expect(svc.cos(0, 'deg')).toBeCloseTo(1, 10);
    });

    it('cos(90, deg) ≈ 0', () => {
      expect(svc.cos(90, 'deg')).toBeCloseTo(0, 10);
    });

    it('cos(0, rad) = 1', () => {
      expect(svc.cos(0, 'rad')).toBeCloseTo(1, 10);
    });

    it('cos(0, grad) = 1', () => {
      expect(svc.cos(0, 'grad')).toBeCloseTo(1, 10);
    });
  });

  describe('tan', () => {
    it('tan(45, deg) ≈ 1', () => {
      expect(svc.tan(45, 'deg')).toBeCloseTo(1, 10);
    });

    it('tan(0, rad) = 0', () => {
      expect(svc.tan(0, 'rad')).toBeCloseTo(0, 10);
    });

    it('tan(90, deg) returns Infinity (near-undefined)', () => {
      expect(svc.tan(90, 'deg')).toBe(Infinity);
    });
  });

  describe('sqrt', () => {
    it('sqrt(4) = 2', () => {
      expect(svc.sqrt(4)).toBe(2);
    });

    it('sqrt(0) = 0', () => {
      expect(svc.sqrt(0)).toBe(0);
    });

    it('sqrt(2) ≈ 1.4142', () => {
      expect(svc.sqrt(2)).toBeCloseTo(1.41421356, 6);
    });

    it('throws for sqrt(-1)', () => {
      expect(() => svc.sqrt(-1)).toThrow();
    });

    it('throws for sqrt(-100)', () => {
      expect(() => svc.sqrt(-100)).toThrow();
    });
  });

  describe('log (natural logarithm)', () => {
    it('log(1) = 0', () => {
      expect(svc.log(1)).toBe(0);
    });

    it('log(e) ≈ 1', () => {
      expect(svc.log(Math.E)).toBeCloseTo(1, 10);
    });

    it('throws for log(0)', () => {
      expect(() => svc.log(0)).toThrow();
    });

    it('throws for log(-1)', () => {
      expect(() => svc.log(-1)).toThrow();
    });
  });

  describe('power', () => {
    it('2^10 = 1024', () => {
      expect(svc.power(2, 10)).toBe(1024);
    });

    it('power with 0 exponent = 1', () => {
      expect(svc.power(5, 0)).toBe(1);
    });

    it('power with negative exponent', () => {
      expect(svc.power(2, -1)).toBe(0.5);
    });

    it('power(2, 100) — large exponent', () => {
      expect(svc.power(2, 100)).toBe(Math.pow(2, 100));
    });

    it('power(0, 0) = 1', () => {
      expect(svc.power(0, 0)).toBe(1);
    });
  });
});
