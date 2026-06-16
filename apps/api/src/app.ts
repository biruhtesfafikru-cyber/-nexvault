import cors from 'cors';
import express, { Application } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';
import { globalLimiter } from './middleware/rateLimiter';
import apiRouter from './routes';

export function createApp(): Application {
  const app = express();

  // Security headers.
  app.use(helmet());

  // CORS — allow configured frontend origins.
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || env.corsOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error(`Origin not allowed by CORS: ${origin}`));
        }
      },
      credentials: true,
    }),
  );

  // Body parsing.
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Request logging.
  app.use(morgan(env.isProd ? 'combined' : 'dev'));

  // Rate limiting (global).
  app.use(globalLimiter);

  // API routes (versioned).
  app.use('/api/v1', apiRouter);

  // 404 + error handling.
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
