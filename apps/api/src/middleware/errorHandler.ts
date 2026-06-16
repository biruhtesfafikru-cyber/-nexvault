import { NextFunction, Request, Response } from 'express';
import { fail } from '@nexvault/shared';
import { AppError } from '../lib/AppError';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json(fail(err.code, err.message, err.details));
    return;
  }

  console.error('[error]', err);
  res
    .status(500)
    .json(fail('INTERNAL', 'An unexpected error occurred'));
}
