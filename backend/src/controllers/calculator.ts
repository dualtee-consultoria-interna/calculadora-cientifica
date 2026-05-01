import { Request, Response, NextFunction } from 'express';
import { CalculatorService } from '../services/calculator';
import { AngleUnit } from '@calc/shared';

const service = new CalculatorService();

export function add(req: Request, res: Response, next: NextFunction): void {
  try {
    const { a, b } = req.body as { a: number; b: number };
    res.json({ result: service.add(a, b) });
  } catch (err) {
    next(err);
  }
}

export function subtract(req: Request, res: Response, next: NextFunction): void {
  try {
    const { a, b } = req.body as { a: number; b: number };
    res.json({ result: service.subtract(a, b) });
  } catch (err) {
    next(err);
  }
}

export function multiply(req: Request, res: Response, next: NextFunction): void {
  try {
    const { a, b } = req.body as { a: number; b: number };
    res.json({ result: service.multiply(a, b) });
  } catch (err) {
    next(err);
  }
}

export function divide(req: Request, res: Response, next: NextFunction): void {
  try {
    const { a, b } = req.body as { a: number; b: number };
    res.json({ result: service.divide(a, b) });
  } catch (err) {
    next(err);
  }
}

export function sin(req: Request, res: Response, next: NextFunction): void {
  try {
    const { value, unit } = req.body as { value: number; unit: AngleUnit };
    res.json({ result: service.sin(value, unit) });
  } catch (err) {
    next(err);
  }
}

export function cos(req: Request, res: Response, next: NextFunction): void {
  try {
    const { value, unit } = req.body as { value: number; unit: AngleUnit };
    res.json({ result: service.cos(value, unit) });
  } catch (err) {
    next(err);
  }
}

export function tan(req: Request, res: Response, next: NextFunction): void {
  try {
    const { value, unit } = req.body as { value: number; unit: AngleUnit };
    res.json({ result: service.tan(value, unit) });
  } catch (err) {
    next(err);
  }
}

export function sqrt(req: Request, res: Response, next: NextFunction): void {
  try {
    const { value } = req.body as { value: number };
    res.json({ result: service.sqrt(value) });
  } catch (err) {
    next(err);
  }
}

export function log(req: Request, res: Response, next: NextFunction): void {
  try {
    const { value } = req.body as { value: number };
    res.json({ result: service.log(value) });
  } catch (err) {
    next(err);
  }
}

export function power(req: Request, res: Response, next: NextFunction): void {
  try {
    const { a, b } = req.body as { a: number; b: number };
    res.json({ result: service.power(a, b) });
  } catch (err) {
    next(err);
  }
}
