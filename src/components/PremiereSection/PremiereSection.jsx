import usePremieres from '../../hooks/usePremieres'
import SkeletonLoader from '../SkeletonLoader/SkeletonLoader'

function PremiereSection() {
  const { status, data, error } = usePremieres()

  return (
    <section className="premieres" aria-labelledby="premieres-title">
      <div className="premieres__heading">
        <div>
          <p className="hero__eyebrow">Próximamente</p>
          <h2 id="premieres-title">Estrenos</h2>
        </div>
        {status === 'success' && <span className="text-muted">Desliza para explorar</span>}
      </div>
      {status === 'loading' && <SkeletonLoader />}
      {status === 'error' && <p className="premieres__message" role="alert">{error}</p>}
      {status === 'success' && (
        <div className="premieres__track" aria-label="Carrusel de estrenos">
          {data.map((movie) => (
            <article className="premiere-card" key={movie.id}>
              <img src={movie.imagen} alt="" className="premiere-card__image" />
              <div className="premiere-card__body">
                <h3>{movie.titulo}</h3>
                <p>{movie.sinopsis}</p>
                <span className="premiere-card__rating">★ {movie.valoracion.toFixed(1)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default PremiereSection
