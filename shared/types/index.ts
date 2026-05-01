export type AngleUnit = 'deg' | 'rad' | 'grad';

export interface CalculationRequest {
  a?: number;
  b?: number;
  value?: number;
  unit?: AngleUnit;
}

export interface CalculationResponse {
  result: number;
}

export interface HistoryEntry {
  id: string;
  operation: string;
  operands: number[];
  result: number;
  timestamp: string;
}

export interface CalculatorState {
  currentInput: string;
  previousInput: string;
  operation: string | null;
  result: number | null;
  angleUnit: AngleUnit;
  history: HistoryEntry[];
}
