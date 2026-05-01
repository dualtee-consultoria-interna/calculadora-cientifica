import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';
import { historyService } from '../services/history';

export function getHistory(_req: Request, res: Response, next: NextFunction): void {
  try {
    res.json(historyService.getAll());
  } catch (err) {
    next(err);
  }
}

export function addHistory(req: Request, res: Response, next: NextFunction): void {
  try {
    const { operation, operands, result } = req.body as {
      operation: string;
      operands: number[];
      result: number;
    };
    const entry = {
      id: randomUUID(),
      operation,
      operands,
      result,
      timestamp: new Date().toISOString(),
    };
    historyService.add(entry);
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
}

export function clearHistory(_req: Request, res: Response, next: NextFunction): void {
  try {
    historyService.clear();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
