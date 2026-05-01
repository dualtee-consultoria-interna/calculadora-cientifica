import pino from 'pino'

const isDev = process.env.NODE_ENV !== 'production'

// In development, attempt pino-pretty for human-readable output (install separately).
// In production, JSON is emitted at 'info' level — structured for log aggregators.
function makeTransport() {
  if (!isDev) return undefined
  try {
    require.resolve('pino-pretty')
    return { target: 'pino-pretty', options: { colorize: true } }
  } catch {
    return undefined
  }
}

const logger = pino({
  level: isDev ? 'debug' : 'info',
  transport: makeTransport(),
})

export default logger
