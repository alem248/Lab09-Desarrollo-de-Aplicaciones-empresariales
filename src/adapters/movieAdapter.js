// Convierte registros de la fuente de datos al contrato único de la UI.
export function adaptMovie(source) {
  return {
    id: source.id,
    titulo: source.titulo ?? source.title ?? 'Película sin título',
    imagen: source.imagen ?? source.poster ?? '/posters/pelicula-1.svg',
    sinopsis: source.sinopsis ?? source.overview ?? '',
    clasificacion: source.clasificacion ?? source.rating ?? 'APT',
    valoracion: Number(source.valoracion ?? source.score ?? 0),
    horarios: Array.isArray(source.horarios) ? source.horarios : [],
  }
}
