import Redis from 'ioredis';
import { env } from '../config/env';

export const redis = new Redis(env.redisUrl, {
  lazyConnect: true,
  maxRetriesPerRequest: 2,
});

redis.on('error', (err) => {
  // Avoid crashing the process on transient Redis errors; log instead.
  console.error('[redis] connection error:', err.message);
});

export async function connectRedis(): Promise<void> {
  if (redis.status === 'ready' || redis.status === 'connecting') return;
  try {
    await redis.connect();
    console.log('[redis] connected');
  } catch (err) {
    console.error('[redis] failed to connect:', (err as Error).message);
  }
}
