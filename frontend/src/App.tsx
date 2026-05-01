import './App.css'
import Display from './components/Display'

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
      </div>
    </div>
  )
}
