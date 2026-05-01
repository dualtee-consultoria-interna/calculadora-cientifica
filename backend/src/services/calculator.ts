import Decimal from 'decimal.js';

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
}
