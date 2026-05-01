import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';
import logger from './logger';
import { errorHandler } from './middleware/errorHandler';
import calculatorRoutes from './routes/calculator';
import scientificRoutes from './routes/scientific';
import historyRoutes from './routes/history';

const app = express();

app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));
if (process.env.NODE_ENV !== 'test') {
  // Share the same pino instance so all logs go through one stream/transport
  app.use(pinoHttp({ logger }));
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/calc', calculatorRoutes);
app.use('/api/sci', scientificRoutes);
app.use('/api/history', historyRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use(errorHandler);

export default app;
