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

  return (
    <div className="app">
      <div className="calculator">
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
      </div>
      <div className="historyPanel">
        <History
          entries={history}
          onUse={handleUseHistoryEntry}
          onClear={handleClearHistory}
        />
      </div>
    </div>
  )
}
