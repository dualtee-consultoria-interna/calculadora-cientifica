import type { HistoryEntry } from '@calc/shared/types/index'
import styles from './History.module.css'

interface HistoryProps {
  entries: HistoryEntry[]
  onUse: (result: number) => void
  onClear: () => void
}

function formatExpression(entry: HistoryEntry): string {
  const { operation, operands } = entry
  if (operands.length === 1) return `${operation}(${operands[0]})`
  if (operands.length === 2) return `${operands[0]} ${operation} ${operands[1]}`
  return operation
}

export default function History({ entries, onUse, onClear }: HistoryProps) {
  const sorted = [...entries].reverse()

  return (
    <div className={styles.history}>
      <div className={styles.header}>
        <span className={styles.title}>History</span>
        {entries.length > 0 && (
          <button
            className={styles.clearBtn}
            aria-label="clear history"
            onClick={onClear}
            type="button"
          >
            Clear
          </button>
        )}
      </div>
      <div className={styles.list} role="list" aria-label="calculation history">
        {sorted.length === 0 ? (
          <p className={styles.empty}>No calculations yet</p>
        ) : (
          sorted.map((entry) => (
            <div key={entry.id} className={styles.entry} role="listitem">
              <div className={styles.entryInfo}>
                <div className={styles.entryExpr}>{formatExpression(entry)}</div>
                <div className={styles.entryResult}>= {entry.result}</div>
              </div>
              <button
                className={styles.useBtn}
                aria-label={`use result ${entry.result}`}
                onClick={() => onUse(entry.result)}
                type="button"
              >
                Use
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
