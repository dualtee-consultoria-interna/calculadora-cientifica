import styles from './Display.module.css'

interface DisplayProps {
  currentInput: string
  previousInput: string
  operator: string | null
  error: string | null
}

function formatDisplay(raw: string): string {
  if (raw === '' || raw === '0') return '0'
  const num = parseFloat(raw)
  if (isNaN(num)) return raw
  if (num !== 0 && Math.abs(num) < 0.0001) {
    return num.toExponential(6)
  }
  const digits = raw.replace(/[-.]/, '')
  if (digits.length > 12) {
    return num.toExponential(6)
  }
  return raw
}

export default function Display({ currentInput, previousInput, operator, error }: DisplayProps) {
  const displayValue = error ?? formatDisplay(currentInput || '0')
  const prevExpr = previousInput && operator ? `${previousInput} ${operator}` : ''

  return (
    <div className={styles.display} role="status" aria-live="polite" aria-atomic="true">
      <div className={styles.expression} aria-label="previous expression">
        {prevExpr}
      </div>
      <div
        className={`${styles.current}${error ? ` ${styles.currentError}` : ''}`}
        aria-label={error ? `error: ${displayValue}` : `current value: ${displayValue}`}
      >
        {displayValue}
      </div>
    </div>
  )
}
