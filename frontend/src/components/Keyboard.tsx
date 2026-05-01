import styles from './Keyboard.module.css'

interface KeyboardProps {
  onNumber: (n: string) => void
  onOperator: (op: string) => void
  onEquals: () => void
  onClear: () => void
  onDelete: () => void
}

type BtnVariant = 'number' | 'operator' | 'equals' | 'clear' | 'special'

interface BtnDef {
  label: string
  ariaLabel: string
  variant: BtnVariant
  action: () => void
}

export default function Keyboard({ onNumber, onOperator, onEquals, onClear, onDelete }: KeyboardProps) {
  const rows: BtnDef[][] = [
    [
      { label: 'C',  ariaLabel: 'clear',              variant: 'clear',    action: onClear },
      { label: '⌫',  ariaLabel: 'backspace',           variant: 'special',  action: onDelete },
      { label: '%',  ariaLabel: 'percent',             variant: 'special',  action: () => onOperator('%') },
      { label: '÷',  ariaLabel: 'divide',              variant: 'operator', action: () => onOperator('÷') },
    ],
    [
      { label: '7',  ariaLabel: '7',                  variant: 'number',   action: () => onNumber('7') },
      { label: '8',  ariaLabel: '8',                  variant: 'number',   action: () => onNumber('8') },
      { label: '9',  ariaLabel: '9',                  variant: 'number',   action: () => onNumber('9') },
      { label: '×',  ariaLabel: 'multiply',            variant: 'operator', action: () => onOperator('×') },
    ],
    [
      { label: '4',  ariaLabel: '4',                  variant: 'number',   action: () => onNumber('4') },
      { label: '5',  ariaLabel: '5',                  variant: 'number',   action: () => onNumber('5') },
      { label: '6',  ariaLabel: '6',                  variant: 'number',   action: () => onNumber('6') },
      { label: '-',  ariaLabel: 'subtract',            variant: 'operator', action: () => onOperator('-') },
    ],
    [
      { label: '1',  ariaLabel: '1',                  variant: 'number',   action: () => onNumber('1') },
      { label: '2',  ariaLabel: '2',                  variant: 'number',   action: () => onNumber('2') },
      { label: '3',  ariaLabel: '3',                  variant: 'number',   action: () => onNumber('3') },
      { label: '+',  ariaLabel: 'add',                 variant: 'operator', action: () => onOperator('+') },
    ],
    [
      { label: '±',  ariaLabel: 'toggle sign',         variant: 'special',  action: () => onOperator('±') },
      { label: '0',  ariaLabel: '0',                  variant: 'number',   action: () => onNumber('0') },
      { label: '.',  ariaLabel: 'decimal point',       variant: 'number',   action: () => onNumber('.') },
      { label: '=',  ariaLabel: 'equals',              variant: 'equals',   action: onEquals },
    ],
  ]

  const variantClass: Record<BtnVariant, string> = {
    number:   styles.btnNumber,
    operator: styles.btnOperator,
    equals:   styles.btnEquals,
    clear:    styles.btnClear,
    special:  styles.btnSpecial,
  }

  return (
    <div className={styles.keyboard}>
      <div className={styles.grid}>
        {rows.flat().map((btn) => (
          <button
            key={btn.ariaLabel}
            className={`${styles.btn} ${variantClass[btn.variant]}`}
            aria-label={btn.ariaLabel}
            onClick={btn.action}
            type="button"
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  )
}
