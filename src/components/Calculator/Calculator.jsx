// src/components/Calculator/Calculator.jsx
// src/components/Calculator/Calculator.jsx
import { useRef, useState, memo } from 'react'

const Calculator = memo(() => {
  const inputRef = useRef()
  const [first, setFirst] = useState(null)
  const [operation, setOperation] = useState(null)
  const [results, setResults] = useState([])

  function handleOperation(op) {
    if (inputRef.current.value === '') return
    setFirst(Number(inputRef.current.value))
    setOperation(op)
    inputRef.current.value = ''
  }

  function handleEqual() {
    if (first === null || !operation || inputRef.current.value === '') return

    const second = Number(inputRef.current.value)
    let res
    switch (operation) {
      case '+':
        res = first + second
        break
      case '-':
        res = first - second
        break
      case '*':
        res = first * second
        break
      case '/':
        res = second !== 0 ? first / second : 'Error'
        break
      default:
        return
    }

    const newResults = [...results, res].sort((a, b) => a - b)
    setResults(newResults)

    setFirst(null)
    setOperation(null)
    inputRef.current.value = ''
  }

  return (
    <div>
      <input type='number' ref={inputRef} />
      <div>
        <button onClick={() => handleOperation('+')}>+</button>
        <button onClick={() => handleOperation('-')}>-</button>
        <button onClick={() => handleOperation('*')}>*</button>
        <button onClick={() => handleOperation('/')}>/</button>
        <button onClick={handleEqual}>=</button>
      </div>
      <h3>Histórico</h3>
      <ul>
        {results.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
    </div>
  )
})

export default Calculator
