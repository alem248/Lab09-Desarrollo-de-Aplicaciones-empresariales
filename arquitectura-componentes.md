# Arquitectura y flujo de datos

## Árbol de componentes

```text
main.jsx
└── App
    ├── Header (favoriteCount: número)
    ├── main
    │   ├── PremiereSection
    │   │   ├── usePremieres → { status, data, error }
    │   │   ├── SkeletonLoader (status = loading)
    │   │   └── tarjetas de estreno (status = success)
    │   ├── Hero (featuredMovie, query, onQueryChange, onClearFilters)
    │   │   └── MovieSearch (value, onChange)
    │   └── MovieList (películas adaptadas, consulta filtrada, favoritas,
    │       columnas, onToggleFavorite, onClearQuery)
    │       └── MovieCard (película, isFavorite, onToggleFavorite)
    │           └── Button
    ├── Footer
    └── Toast (message, onClose)
```

## Flujo y propiedad del estado

- `App` carga y adapta la cartelera con `adaptMovie`, conserva favoritas y el texto actual de búsqueda. También deriva el texto filtrado mediante `useDebounce` y el número de columnas a partir de `useWindowSize`.
- `Hero` controla la entrada a través de `query` y comunica cambios con `onQueryChange`. El botón **Limpiar filtros** llama a `clearQuery`, que vacía el texto; el hook sincroniza el listado de inmediato cuando el valor queda vacío.
- `MovieList` recibe la consulta aplicada y la colección, filtra por título o sinopsis ignorando mayúsculas y acentos, y dibuja las tarjetas. El tamaño de ventana determina una, dos, tres o cuatro columnas.
- `MovieCard` solo notifica el identificador de película mediante `onToggleFavorite`. `App` modifica la colección, calcula el mensaje de feedback y `Toast` lo presenta globalmente; la tarjeta no conoce el componente Toast.
- `Header` recibe únicamente `favoriteCount`, un valor derivado (`favorites.length`). No necesita la colección ni la lógica de actualización.
- `PremiereSection` consume `usePremieres`, que expone estados explícitos `loading`, `success` y `error`. La sección muestra el esqueleto, el carrusel o el mensaje de error de acuerdo con ese estado.

## Justificación del estado de favoritas

El contador no debe ser propietario de `Header`: la lista completa de favoritas se necesita en `App` para persistirla, decidir qué tarjeta está marcada y actualizarla al hacer clic. `App` es el ancestro común de cabecera y listado, por lo que mantener allí la fuente de verdad evita estados duplicados y desincronizados. La cabecera recibe solo el dato mínimo que presenta —el conteo—, siguiendo el principio de mínimo acoplamiento. Así no conoce el modelo de película ni necesita recibir una colección que no utiliza.

Las favoritas se inicializan desde `localStorage` y se persisten en cada cambio. Si el almacenamiento está bloqueado o contiene datos inválidos, la aplicación sigue funcionando en memoria.
