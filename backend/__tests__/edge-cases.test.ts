import { CalculatorService } from '../src/services/calculator';

const svc = new CalculatorService();

describe('Edge Cases — Mathematical Operations', () => {
  describe('Division by zero', () => {
    it('divide(10, 0) throws "Division by zero"', () => {
      expect(() => svc.divide(10, 0)).toThrow('Division by zero');
    });

    it('divide(0, 0) throws "Division by zero"', () => {
      expect(() => svc.divide(0, 0)).toThrow('Division by zero');
    });

    it('divide(-5, 0) throws "Division by zero"', () => {
      expect(() => svc.divide(-5, 0)).toThrow('Division by zero');
    });
  });

  describe('sqrt of negative numbers', () => {
    it('sqrt(-1) throws', () => {
      expect(() => svc.sqrt(-1)).toThrow();
    });

    it('sqrt(-100) throws', () => {
      expect(() => svc.sqrt(-100)).toThrow();
    });

    it('sqrt(-0.001) throws', () => {
      expect(() => svc.sqrt(-0.001)).toThrow();
    });
  });

  describe('log edge cases', () => {
    it('log(0) throws', () => {
      expect(() => svc.log(0)).toThrow();
    });

    it('log(-1) throws', () => {
      expect(() => svc.log(-1)).toThrow();
    });

    it('log(-100) throws', () => {
      expect(() => svc.log(-100)).toThrow();
    });
  });

  describe('0.1 + 0.2 precision with Decimal.js', () => {
    it('0.1 + 0.2 === 0.3 exactly', () => {
      expect(svc.add(0.1, 0.2)).toBe(0.3);
    });

    it('0.3 - 0.1 === 0.2 exactly', () => {
      expect(svc.subtract(0.3, 0.1)).toBe(0.2);
    });
  });

  describe('Very large inputs', () => {
    it('add near Number.MAX_SAFE_INTEGER stays accurate', () => {
      const big = Number.MAX_SAFE_INTEGER;
      expect(svc.add(big, 0)).toBe(big);
    });

    it('multiply by 1 near MAX_SAFE_INTEGER', () => {
      const big = Number.MAX_SAFE_INTEGER;
      expect(svc.multiply(big, 1)).toBe(big);
    });

    it('power(2, 100) — large exponent does not throw', () => {
      const result = svc.power(2, 100);
      expect(result).toBe(Math.pow(2, 100));
    });

    it('power(2, 53) equals 2^53', () => {
      expect(svc.power(2, 53)).toBe(Math.pow(2, 53));
    });
  });

  describe('tan(90, deg) — graceful handling near undefined', () => {
    it('returns Infinity instead of throwing', () => {
      expect(svc.tan(90, 'deg')).toBe(Infinity);
    });

    it('tan(270, deg) returns Infinity', () => {
      expect(svc.tan(270, 'deg')).toBe(Infinity);
    });
  });
});
