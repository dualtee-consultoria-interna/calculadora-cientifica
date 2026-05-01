import './App.css'
import Display from './components/Display'
import History from './components/History'
import Keyboard from './components/Keyboard'

export default function App() {
  return (
    <div className="app">
      <div className="calculator">
        <Display
          currentInput="0"
          previousInput=""
          operator={null}
          error={null}
        />
        <Keyboard
          onNumber={() => undefined}
          onOperator={() => undefined}
          onScientific={() => undefined}
          onEquals={() => undefined}
          onClear={() => undefined}
          onDelete={() => undefined}
          angleUnit="deg"
          onAngleUnit={() => undefined}
        />
      </div>
      <div className="historyPanel">
        <History entries={[]} onUse={() => undefined} onClear={() => undefined} />
      </div>
    </div>
  )
}
