import Decimal from 'decimal.js';
import { AngleUnit } from '@calc/shared';

function assertFinite(value: number, name: string): void {
  if (!Number.isFinite(value)) {
    throw new Error(`Invalid argument: ${name} must be a finite number`);
  }
}

export class CalculatorService {
  add(a: number, b: number): number {
    assertFinite(a, 'a');
    assertFinite(b, 'b');
    return new Decimal(a).plus(b).toNumber();
  }

  subtract(a: number, b: number): number {
    assertFinite(a, 'a');
    assertFinite(b, 'b');
    return new Decimal(a).minus(b).toNumber();
  }

  multiply(a: number, b: number): number {
    assertFinite(a, 'a');
    assertFinite(b, 'b');
    return new Decimal(a).times(b).toNumber();
  }

  divide(a: number, b: number): number {
    assertFinite(a, 'a');
    assertFinite(b, 'b');
    if (b === 0) {
      throw new Error('Division by zero');
    }
    return new Decimal(a).dividedBy(b).toNumber();
  }

  private toRadians(value: number, unit: AngleUnit): number {
    if (unit === 'rad') return value;
    if (unit === 'deg') return new Decimal(value).times(Decimal.acos(-1)).dividedBy(180).toNumber();
    // grad: 400 grad = 2π rad
    return new Decimal(value).times(Decimal.acos(-1)).dividedBy(200).toNumber();
  }

  sin(x: number, unit: AngleUnit): number {
    assertFinite(x, 'x');
    return Math.sin(this.toRadians(x, unit));
  }

  cos(x: number, unit: AngleUnit): number {
    assertFinite(x, 'x');
    return Math.cos(this.toRadians(x, unit));
  }

  tan(x: number, unit: AngleUnit): number {
    assertFinite(x, 'x');
    const radians = this.toRadians(x, unit);
    const cosVal = Math.cos(radians);
    if (Math.abs(cosVal) < 1e-14) {
      return Infinity;
    }
    return Math.tan(radians);
  }

  sqrt(x: number): number {
    assertFinite(x, 'x');
    if (x < 0) {
      throw new Error('Square root of negative number');
    }
    return new Decimal(x).sqrt().toNumber();
  }

  log(x: number): number {
    assertFinite(x, 'x');
    if (x <= 0) {
      throw new Error('Logarithm of non-positive number');
    }
    return new Decimal(x).ln().toNumber();
  }

  power(base: number, exp: number): number {
    assertFinite(base, 'base');
    assertFinite(exp, 'exp');
    return new Decimal(base).pow(exp).toNumber();
  }
}
