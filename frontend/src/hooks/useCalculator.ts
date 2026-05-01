import { useState, useCallback, useEffect } from 'react'
import type { AngleUnit, HistoryEntry } from '@calc/shared/types/index'
import { ApiService } from '../services/api'

const LS_HISTORY = 'calc_history'
const LS_ANGLE_UNIT = 'calc_angle_unit'

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(LS_HISTORY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as HistoryEntry[]
  } catch {
    return []
  }
}

function loadAngleUnit(): AngleUnit {
  try {
    const raw = localStorage.getItem(LS_ANGLE_UNIT)
    if (raw === 'deg' || raw === 'rad' || raw === 'grad') return raw
  } catch {
    // ignore
  }
  return 'deg'
}

export interface UseCalculatorReturn {
  currentInput: string
  previousInput: string
  operation: string | null
  result: number | null
  angleUnit: AngleUnit
  error: string | null
  history: HistoryEntry[]
  handleNumber: (n: string) => void
  handleOperator: (op: string) => void
  handleScientific: (fn: string) => Promise<void>
  handleEquals: () => Promise<void>
  handleClear: () => void
  handleDelete: () => void
  setAngleUnit: (unit: AngleUnit) => void
  handleUseHistoryEntry: (r: number) => void
  handleClearHistory: () => void
}

export function useCalculator(): UseCalculatorReturn {
  const [currentInput, setCurrentInput] = useState('0')
  const [previousInput, setPreviousInput] = useState('')
  const [operation, setOperation] = useState<string | null>(null)
  const [result, setResult] = useState<number | null>(null)
  const [angleUnit, setAngleUnitState] = useState<AngleUnit>(loadAngleUnit)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  // On mount: load history from API (source of truth); fallback to localStorage
  useEffect(() => {
    ApiService.getHistory()
      .then(entries => setHistory(entries))
      .catch(() => {
        // Backend unavailable — keep localStorage data silently
      })
  }, [])

  // Persist history to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(LS_HISTORY, JSON.stringify(history))
    } catch {
      // ignore quota errors
    }
  }, [history])

  useEffect(() => {
    try {
      localStorage.setItem(LS_ANGLE_UNIT, angleUnit)
    } catch {
      // ignore
    }
  }, [angleUnit])

  const handleNumber = useCallback((n: string) => {
    setError(null)
    if (n === '.') {
      if (waitingForOperand) {
        setCurrentInput('0.')
        setWaitingForOperand(false)
        return
      }
      if (currentInput.includes('.')) return
      setCurrentInput(prev => prev + '.')
      return
    }
    if (waitingForOperand) {
      setCurrentInput(n === '0' ? '0' : n)
      setWaitingForOperand(false)
      return
    }
    setCurrentInput(prev => (prev === '0' ? n : prev + n))
  }, [currentInput, waitingForOperand])

  const handleOperator = useCallback((op: string) => {
    setError(null)
    if (op === '±') {
      setCurrentInput(prev => {
        const num = parseFloat(prev)
        return isNaN(num) ? prev : String(-num)
      })
      return
    }
    if (op === '%') {
      setCurrentInput(prev => {
        const num = parseFloat(prev)
        return isNaN(num) ? prev : String(num / 100)
      })
      return
    }
    setPreviousInput(currentInput)
    setOperation(op)
    setWaitingForOperand(true)
  }, [currentInput])

  const addHistoryEntry = useCallback(async (op: string, operands: number[], res: number) => {
    try {
      const apiEntry = await ApiService.addHistory(op, operands, res)
      setHistory(prev => [...prev, apiEntry])
    } catch {
      // Backend unavailable — create local entry
      const entry: HistoryEntry = {
        id: crypto.randomUUID(),
        operation: op,
        operands,
        result: res,
        timestamp: new Date().toISOString(),
      }
      setHistory(prev => [...prev, entry])
    }
  }, [])

  const handleEquals = useCallback(async () => {
    if (!operation || !previousInput) return
    setError(null)
    const a = parseFloat(previousInput)
    const b = parseFloat(currentInput)
    try {
      let calcResult: number
      switch (operation) {
        case '+':  ({ result: calcResult } = await ApiService.add(a, b));             break
        case '-':  ({ result: calcResult } = await ApiService.subtract(a, b));        break
        case '×':  ({ result: calcResult } = await ApiService.multiply(a, b));        break
        case '÷':  ({ result: calcResult } = await ApiService.divide(a, b));          break
        case 'xʸ': ({ result: calcResult } = await ApiService.power(a, b, angleUnit)); break
        default: return
      }
      setCurrentInput(String(calcResult))
      setResult(calcResult)
      setPreviousInput('')
      setOperation(null)
      setWaitingForOperand(true)
      await addHistoryEntry(operation, [a, b], calcResult)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error')
    }
  }, [operation, previousInput, currentInput, angleUnit, addHistoryEntry])

  const handleScientific = useCallback(async (fn: string) => {
    setError(null)
    const value = parseFloat(currentInput)
    if (isNaN(value)) {
      setError('Invalid input')
      return
    }
    if (fn === 'power') {
      setPreviousInput(currentInput)
      setOperation('xʸ')
      setWaitingForOperand(true)
      return
    }
    try {
      let calcResult: number
      switch (fn) {
        case 'sin':  ({ result: calcResult } = await ApiService.sin(value, angleUnit));  break
        case 'cos':  ({ result: calcResult } = await ApiService.cos(value, angleUnit));  break
        case 'tan':  ({ result: calcResult } = await ApiService.tan(value, angleUnit));  break
        case 'sqrt': ({ result: calcResult } = await ApiService.sqrt(value));            break
        case 'log':  ({ result: calcResult } = await ApiService.log(value));             break
        case 'ln':
          if (value <= 0) throw new Error('ln of non-positive number')
          calcResult = Math.log(value)
          break
        default: return
      }
      setCurrentInput(String(calcResult))
      setResult(calcResult)
      setWaitingForOperand(true)
      await addHistoryEntry(fn, [value], calcResult)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error')
    }
  }, [currentInput, angleUnit, addHistoryEntry])

  const handleClear = useCallback(() => {
    setCurrentInput('0')
    setPreviousInput('')
    setOperation(null)
    setResult(null)
    setError(null)
    setWaitingForOperand(false)
  }, [])

  const handleDelete = useCallback(() => {
    setError(null)
    setCurrentInput(prev => (prev.length <= 1 ? '0' : prev.slice(0, -1)))
  }, [])

  const setAngleUnit = useCallback((unit: AngleUnit) => {
    setAngleUnitState(unit)
  }, [])

  const handleUseHistoryEntry = useCallback((r: number) => {
    setCurrentInput(String(r))
    setError(null)
    setWaitingForOperand(false)
  }, [])

  const handleClearHistory = useCallback(() => {
    setHistory([])
    ApiService.clearHistory().catch(() => {
      // Backend unavailable — cleared locally only
    })
  }, [])

  return {
    currentInput,
    previousInput,
    operation,
    result,
    angleUnit,
    error,
    history,
    handleNumber,
    handleOperator,
    handleScientific,
    handleEquals,
    handleClear,
    handleDelete,
    setAngleUnit,
    handleUseHistoryEntry,
    handleClearHistory,
  }
}
