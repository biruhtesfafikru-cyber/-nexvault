import { Router } from 'express';
import { ok } from '@nexvault/shared';
import healthRouter from './health';

const router = Router();

router.use('/health', healthRouter);

// API root — version & feature discovery. Domain routes (auth, markets,
// orders, wallets, admin) are mounted here in subsequent phases.
router.get('/', (_req, res) => {
  res.json(
    ok({
      name: 'NexVault API',
      version: 'v1',
      endpoints: ['/api/v1/health'],
    }),
  );
});

export default router;
