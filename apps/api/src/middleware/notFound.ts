import { Request, Response } from 'express';
import { fail } from '@nexvault/shared';

export function notFound(req: Request, res: Response): void {
  res.status(404).json(fail('NOT_FOUND', `Route not found: ${req.method} ${req.originalUrl}`));
}
