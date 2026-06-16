import { createApp } from './app';
import { env } from './config/env';
import { prisma } from './lib/prisma';
import { connectRedis } from './lib/redis';

async function bootstrap(): Promise<void> {
  const app = createApp();

  // Best-effort Redis connection (non-fatal in dev).
  await connectRedis();

  const server = app.listen(env.port, () => {
    console.log(`[api] NexVault API listening on http://localhost:${env.port}`);
    console.log(`[api] environment: ${env.nodeEnv}`);
  });

  const shutdown = async (signal: string) => {
    console.log(`\n[api] received ${signal}, shutting down...`);
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

bootstrap().catch((err) => {
  console.error('[api] fatal startup error:', err);
  process.exit(1);
});
