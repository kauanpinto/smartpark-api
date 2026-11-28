import cors from 'cors';
import helmet from 'helmet';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { routes } from './routes/index.js';
import { notFound } from './middlewares/not-found.middleware.js';
import { jsonError } from './middlewares/json-error.middleware.js';

const app = express();

app.set('trust proxy', 1);
app.use((req, res, next) => {
  if (req.path === '/health') return next();

  const start = Date.now();
  const route = req.originalUrl.split('?')[0];

  console.log(`[http] -> ${req.method} ${route}`);

  res.on('finish', () => {
    console.log(`[http] <- ${req.method} ${route} ${res.statusCode} ${Date.now() - start}ms`);
  });

  res.on('close', () => {
    if (!res.writableFinished) {
      console.log(`[http] !! ${req.method} ${route} cortada sem resposta ${Date.now() - start}ms`);
    }
  });

  next();
});
app.use(helmet());
app.use(cors({ origin: env.WEB_ORIGIN }));
app.use(
  rateLimit({
    windowMs: 60_000,
    limit: 120,
    skip: (req) => req.path.startsWith('/webhooks/'),
  }),
);
app.use(
  express.json({
    limit: '50kb',
    verify: (req, _res, buf) => {
      req.rawBody = buf.toString('utf8');
    },
  }),
);

app.use(routes);
app.use(notFound);
app.use(jsonError);

export default app;
