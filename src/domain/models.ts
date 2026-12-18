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
  /** May contain HTML: sanitize it before rendering. */
  readonly description: string
  /** ISO 8601 string, kept as a string so it can be serialized into the cache. */
  readonly releaseDate: string
  readonly durationMs: number | null
  readonly audioUrl: string
}

export interface PodcastInfo {
  readonly id: string
  readonly title: string
  readonly author: string
  readonly imageUrl: string
}

export interface PodcastWithEpisodes {
  readonly podcast: PodcastInfo
  readonly episodes: readonly Episode[]
}

export interface PodcastDetail extends PodcastInfo {
  readonly description: string
  readonly episodes: readonly Episode[]
}
