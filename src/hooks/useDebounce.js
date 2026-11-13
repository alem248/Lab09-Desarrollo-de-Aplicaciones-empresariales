import { useEffect, useState } from 'react'

export default function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedValue(value), delay)
    return () => window.clearTimeout(timer)
  }, [value, delay])

  // La limpieza del buscador se refleja sin retardo y cancela el timer previo.
  return [value === '' ? '' : debouncedValue, () => setDebouncedValue(value)]
}
