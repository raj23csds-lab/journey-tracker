import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import createError from 'http-errors';
import authRoutes from './routes/auth.js';
import metroRoutes from './routes/metro.js';
import journeyRoutes from './routes/journey.js';

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/metro', metroRoutes);
app.use('/api/journeys', journeyRoutes);

app.use((_req, _res, next) => {
  next(createError(404, 'Not Found'));
});

app.use((err: any, _req: any, res: any, _next: any) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;

import connectDB from './config/db.js';

async function start() {
  const uri = process.env.MONGO_URI as string;
  await connectDB(uri);
  app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});
