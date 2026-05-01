import app from './app';
import logger from './logger';

// To enable Sentry error monitoring:
//   1. npm install @sentry/node
//   2. import * as Sentry from '@sentry/node'
//   3. Sentry.init({ dsn: process.env.SENTRY_DSN }) — call this before app.listen
//   4. Add Sentry.setupExpressErrorHandler(app) after routes but before errorHandler

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
