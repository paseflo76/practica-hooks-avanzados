import { useState, useEffect } from 'react'

export function useClock() {
  console.log('useClock rendered')
  const [date, setDate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setDate(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return date
}
