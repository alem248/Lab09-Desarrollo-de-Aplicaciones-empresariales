import { useEffect, useState } from 'react'
import sourceMovies from './data/movies'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import MovieList from './components/MovieList/MovieList'
import Footer from './components/Footer/Footer'
import PremiereSection from './components/PremiereSection/PremiereSection'
import Toast from './components/Toast/Toast'
import { adaptMovie } from './adapters/movieAdapter'
import useDebounce from './hooks/useDebounce'
import useWindowSize from './hooks/useWindowSize'

const movies = sourceMovies.map(adaptMovie)
const CLAVE_FAVORITAS = 'cinemax:favoritas'

// Paso 10: lee las favoritas guardadas. Devuelve [] si no hay nada, si el
// navegador bloquea el almacenamiento o si el valor guardado está corrupto.
function cargarFavoritas() {
  try {
    const guardadas = localStorage.getItem(CLAVE_FAVORITAS)
    const parsed = guardadas ? JSON.parse(guardadas) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function App() {
  // Paso 4: lista de favoritas. Vive en App porque MovieCard (nieto) la pinta
  // y MovieList (hijo) la recorre: se eleva al ancestro común.
  // Paso 10: el valor inicial se lee de localStorage de forma perezosa, solo
  // la primera vez que se monta el componente, para que sobrevivan a recargas.
  const [favorites, setFavorites] = useState(cargarFavoritas)

  // Paso 10: cada vez que cambian las favoritas se guardan en el navegador.
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_FAVORITAS, JSON.stringify(favorites))
    } catch {
      // Almacenamiento no disponible (modo privado, cuota llena…): la app
      // sigue funcionando, solo que sin persistir.
    }
  }, [favorites])

  // Paso 6: texto del buscador. Vive en App porque lo escribe Hero (banner)
  // y lo lee MovieList para filtrar: estado elevado al ancestro común.
  const [query, setQuery] = useState('')
  const [debouncedQuery, applySearchNow] = useDebounce(query, 300)
  const { width } = useWindowSize()
  const [toast, setToast] = useState('')

  const toggleFavorite = (movieId) => {
    const movie = movies.find((item) => item.id === movieId)
    const wasFavorite = favorites.includes(movieId)
    setFavorites((current) =>
      current.includes(movieId)
        ? current.filter((id) => id !== movieId)
        : [...current, movieId],
    )
    setToast(wasFavorite ? `${movie?.titulo} se quitó de favoritas` : `${movie?.titulo} se añadió a favoritas`)
  }

  // Limpiar no debe esperar al retardo: borra el texto y el resultado al instante.
  const clearQuery = () => {
    setQuery('')
  }

  return (
    <>
      <Header favoriteCount={favorites.length} />
      <main className="main container">
        <PremiereSection />
        <Hero
          featuredMovie={movies[0]}
          query={query}
          onQueryChange={setQuery}
          onSearch={applySearchNow}
          onClearFilters={clearQuery}
        />
        <MovieList
          movies={movies}
          query={debouncedQuery}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onClearQuery={clearQuery}
          columns={width < 560 ? 1 : width < 850 ? 2 : width < 1160 ? 3 : 4}
        />
      </main>
      <Footer />
      <Toast message={toast} onClose={() => setToast('')} />
    </>
  )
}

export default App
