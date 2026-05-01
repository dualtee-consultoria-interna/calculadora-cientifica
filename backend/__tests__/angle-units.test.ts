import { CalculatorService } from '../src/services/calculator';

const svc = new CalculatorService();

const PRECISION = 10;

describe('Angle Unit Conversion Tests', () => {
  describe('sin', () => {
    it('sin(90, deg) ≈ 1 (within 1e-10)', () => {
      expect(svc.sin(90, 'deg')).toBeCloseTo(1, PRECISION);
    });

    it('sin(Math.PI/2, rad) ≈ 1', () => {
      expect(svc.sin(Math.PI / 2, 'rad')).toBeCloseTo(1, PRECISION);
    });

    it('sin(100, grad) ≈ 1', () => {
      expect(svc.sin(100, 'grad')).toBeCloseTo(1, PRECISION);
    });

    it('sin(0) = 0 in all units', () => {
      expect(svc.sin(0, 'deg')).toBeCloseTo(0, PRECISION);
      expect(svc.sin(0, 'rad')).toBeCloseTo(0, PRECISION);
      expect(svc.sin(0, 'grad')).toBeCloseTo(0, PRECISION);
    });

    it('sin(180, deg) ≈ 0', () => {
      expect(svc.sin(180, 'deg')).toBeCloseTo(0, PRECISION);
    });

    it('sin(200, grad) ≈ 0 (200 grad = π rad)', () => {
      expect(svc.sin(200, 'grad')).toBeCloseTo(0, PRECISION);
    });
  });

  describe('cos', () => {
    it('cos(0, deg) === 1', () => {
      expect(svc.cos(0, 'deg')).toBe(1);
    });

    it('cos(0, rad) === 1', () => {
      expect(svc.cos(0, 'rad')).toBe(1);
    });

    it('cos(0, grad) === 1', () => {
      expect(svc.cos(0, 'grad')).toBe(1);
    });

    it('cos(90, deg) ≈ 0', () => {
      expect(svc.cos(90, 'deg')).toBeCloseTo(0, PRECISION);
    });

    it('cos(100, grad) ≈ 0 (100 grad = π/2 rad)', () => {
      expect(svc.cos(100, 'grad')).toBeCloseTo(0, PRECISION);
    });

    it('cos(200, grad) ≈ -1 (200 grad = π rad)', () => {
      expect(svc.cos(200, 'grad')).toBeCloseTo(-1, PRECISION);
    });
  });

  describe('tan', () => {
    it('tan(45, deg) ≈ 1', () => {
      expect(svc.tan(45, 'deg')).toBeCloseTo(1, PRECISION);
    });

    it('tan(PI/4, rad) ≈ 1', () => {
      expect(svc.tan(Math.PI / 4, 'rad')).toBeCloseTo(1, PRECISION);
    });

    it('tan(50, grad) ≈ 1 (50 grad = π/4 rad)', () => {
      expect(svc.tan(50, 'grad')).toBeCloseTo(1, PRECISION);
    });
  });

  describe('Gradians formula: grad × π / 200', () => {
    it('400 grad = 2π rad → sin(400, grad) ≈ 0', () => {
      expect(svc.sin(400, 'grad')).toBeCloseTo(0, PRECISION);
    });

    it('400 grad = 2π rad → cos(400, grad) ≈ 1', () => {
      expect(svc.cos(400, 'grad')).toBeCloseTo(1, PRECISION);
    });

    it('deg and grad agree at equivalent angles: sin(45deg) = sin(50grad)', () => {
      expect(svc.sin(45, 'deg')).toBeCloseTo(svc.sin(50, 'grad'), PRECISION);
    });
  });
});
