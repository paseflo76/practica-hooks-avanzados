import Calculator from './components/Calculator/Calculator'
import { useClock } from './components/customHooks/useClock'
import Timer from './components/Timer/Timer'

export default function App() {
  const date = useClock()

  return (
    <div>
      <Timer date={date} />
      <Calculator />
    </div>
  )
}
