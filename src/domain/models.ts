/** Podcast tal y como aparece en el ranking de los más populares. */
export interface Podcast {
  readonly id: string
  readonly title: string
  readonly author: string
  readonly imageUrl: string
  readonly summary: string
}

export interface Episode {
  readonly id: string
  readonly title: string
  /** Puede contener HTML: se debe sanear antes de renderizarlo. */
  readonly description: string
  /** Fecha ISO 8601. Se guarda como string para que sea serializable en caché. */
  readonly releaseDate: string
  readonly durationMs: number | null
  readonly audioUrl: string
}

/** Información básica del podcast devuelta por el servicio de detalle. */
export interface PodcastInfo {
  readonly id: string
  readonly title: string
  readonly author: string
  readonly imageUrl: string
}

/** Resultado crudo del servicio de detalle: podcast + sus episodios. */
export interface PodcastWithEpisodes {
  readonly podcast: PodcastInfo
  readonly episodes: readonly Episode[]
}

/** Modelo que consume la vista de detalle. */
export interface PodcastDetail extends PodcastInfo {
  readonly description: string
  readonly episodes: readonly Episode[]
}
