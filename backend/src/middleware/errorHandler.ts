import { Request, Response, NextFunction } from 'express';
import logger from '../logger';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const message = err.message || 'Internal server error';
  const status = (err as Error & { status?: number }).status ?? 500;

  if (status >= 500) {
    logger.error(err);
  }

  res.status(status).json({ error: message });
}
