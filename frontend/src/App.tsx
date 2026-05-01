import { useEffect } from 'react'
import './App.css'
import Display from './components/Display'
import History from './components/History'
import Keyboard from './components/Keyboard'
import { useCalculator } from './hooks/useCalculator'

export default function App() {
  const {
    currentInput, previousInput, operation, angleUnit, error, history,
    handleNumber, handleOperator, handleScientific, handleEquals,
    handleClear, handleDelete, setAngleUnit, handleUseHistoryEntry, handleClearHistory,
  } = useCalculator()

  // Keyboard event → calculator button mapping
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key
      if (/^[0-9]$/.test(k)) { handleNumber(k); return }
      if (k === '.') { handleNumber('.'); return }
      if (k === '+') { handleOperator('+'); return }
      if (k === '-') { handleOperator('-'); return }
      if (k === '*') { handleOperator('×'); return }
      if (k === '/') { e.preventDefault(); handleOperator('÷'); return }
      if (k === '%') { handleOperator('%'); return }
      if (k === 'Enter' || k === '=') { handleEquals(); return }
      if (k === 'Backspace') { handleDelete(); return }
      if (k === 'Escape') { handleClear(); return }
      if (k === 's') { handleScientific('sin'); return }
      if (k === 'c') { handleScientific('cos'); return }
      if (k === 't') { handleScientific('tan'); return }
      if (k === 'r') { handleScientific('sqrt'); return }
      if (k === 'l') { handleScientific('log'); return }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleNumber, handleOperator, handleScientific, handleEquals, handleClear, handleDelete])

  return (
    <div className="app">
      <main className="calculator" aria-label="scientific calculator">
        <Display
          currentInput={currentInput}
          previousInput={previousInput}
          operator={operation}
          error={error}
        />
        <Keyboard
          onNumber={handleNumber}
          onOperator={handleOperator}
          onScientific={handleScientific}
          onEquals={handleEquals}
          onClear={handleClear}
          onDelete={handleDelete}
          angleUnit={angleUnit}
          onAngleUnit={setAngleUnit}
        />
      </main>
      <aside className="historyPanel" aria-label="calculation history">
        <History
          entries={history}
          onUse={handleUseHistoryEntry}
          onClear={handleClearHistory}
        />
      </aside>
    </div>
  )
}
