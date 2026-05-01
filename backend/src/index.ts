import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';
import { errorHandler } from './middleware/errorHandler';
import calculatorRoutes from './routes/calculator';
import scientificRoutes from './routes/scientific';
import historyRoutes from './routes/history';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(pinoHttp());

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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
