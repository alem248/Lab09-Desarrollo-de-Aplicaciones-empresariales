function SkeletonLoader({ count = 3 }) {
  return (
    <div className="premieres__track" aria-label="Cargando estrenos" aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <div className="skeleton-card" key={index}>
          <div className="skeleton skeleton-card__poster" />
          <div className="skeleton skeleton-card__line" />
          <div className="skeleton skeleton-card__line skeleton-card__line--short" />
        </div>
      ))}
    </div>
  )
}

export default SkeletonLoader
