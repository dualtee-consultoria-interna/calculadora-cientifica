import type { AngleUnit } from '@calc/shared/types/index'
import styles from './Keyboard.module.css'

interface KeyboardProps {
  onNumber: (n: string) => void
  onOperator: (op: string) => void
  onScientific: (fn: string) => void
  onEquals: () => void
  onClear: () => void
  onDelete: () => void
  angleUnit: AngleUnit
  onAngleUnit: (unit: AngleUnit) => void
}

type BtnVariant = 'number' | 'operator' | 'equals' | 'clear' | 'special' | 'scientific'

interface BtnDef {
  label: string
  ariaLabel: string
  variant: BtnVariant
  action: () => void
}

export default function Keyboard({
  onNumber, onOperator, onScientific, onEquals, onClear, onDelete, angleUnit, onAngleUnit,
}: KeyboardProps) {
  const sciRows: BtnDef[][] = [
    [
      { label: 'sin', ariaLabel: 'sine',              variant: 'scientific', action: () => onScientific('sin') },
      { label: 'cos', ariaLabel: 'cosine',             variant: 'scientific', action: () => onScientific('cos') },
      { label: 'tan', ariaLabel: 'tangent',            variant: 'scientific', action: () => onScientific('tan') },
      { label: '√',   ariaLabel: 'square root',        variant: 'scientific', action: () => onScientific('sqrt') },
    ],
    [
      { label: 'log', ariaLabel: 'base-10 logarithm',  variant: 'scientific', action: () => onScientific('log') },
      { label: 'ln',  ariaLabel: 'natural logarithm',  variant: 'scientific', action: () => onScientific('ln') },
      { label: 'xʸ',  ariaLabel: 'x to the power y',  variant: 'scientific', action: () => onScientific('power') },
    ],
  ]

  const basicRows: BtnDef[][] = [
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
    number:     styles.btnNumber,
    operator:   styles.btnOperator,
    equals:     styles.btnEquals,
    clear:      styles.btnClear,
    special:    styles.btnSpecial,
    scientific: styles.btnScientific,
  }

  const angleUnits: AngleUnit[] = ['deg', 'rad', 'grad']

  return (
    <div className={styles.keyboard}>
      <div className={styles.sciSection}>
        {sciRows.map((row, ri) => (
          <div key={ri} className={styles.sciRow}>
            {row.map((btn) => (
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
        ))}
        <div className={styles.angleRow} role="group" aria-label="angle unit selector">
          {angleUnits.map((unit) => (
            <button
              key={unit}
              className={`${styles.btn} ${styles.btnAngle}${angleUnit === unit ? ` ${styles.btnAngleActive}` : ''}`}
              aria-label={`angle unit ${unit}`}
              aria-pressed={angleUnit === unit}
              onClick={() => onAngleUnit(unit)}
              type="button"
            >
              {unit.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.grid}>
        {basicRows.flat().map((btn) => (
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
