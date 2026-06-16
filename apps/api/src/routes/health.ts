import { Router } from 'express';
import { ok } from '@nexvault/shared';
import { prisma } from '../lib/prisma';

const router = Router();

router.get('/', async (_req, res) => {
  let database = 'unknown';
  try {
    await prisma.$queryRaw`SELECT 1`;
    database = 'up';
  } catch {
    database = 'down';
  }

  res.json(
    ok({
      service: 'nexvault-api',
      status: 'ok',
      database,
      timestamp: new Date().toISOString(),
    }),
  );
});

export default router;
