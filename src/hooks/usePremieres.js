import { useEffect, useState } from 'react'
import movies from '../data/movies'
import { adaptMovie } from '../adapters/movieAdapter'

const initialState = { status: 'loading', data: [], error: null }

// Simula la latencia de una petición y permite manejar loading/success/error.
export default function usePremieres() {
  const [state, setState] = useState(initialState)

  useEffect(() => {
    let active = true
    const timer = window.setTimeout(() => {
      try {
        const premieres = movies.slice(5, 8).map((movie) => adaptMovie(movie))
        if (!premieres.length) throw new Error('No se encontraron estrenos.')
        if (active) setState({ status: 'success', data: premieres, error: null })
      } catch (error) {
        if (active) setState({ status: 'error', data: [], error: error.message || 'No fue posible cargar los estrenos.' })
      }
    }, 900)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [])

  return state
}
