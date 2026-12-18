/** DTOs: forma (parcial) de las respuestas de la API de iTunes. Solo se tipa lo que se usa. */

interface Label {
  readonly label: string
}

export interface TopPodcastEntryDto {
  readonly 'im:name': Label
  readonly 'im:image': readonly (Label & { readonly attributes: { readonly height: string } })[]
  readonly 'im:artist': Label
  readonly summary?: Label
  readonly id: Label & { readonly attributes: { readonly 'im:id': string } }
}

export interface TopPodcastsResponseDto {
  readonly feed: { readonly entry?: readonly TopPodcastEntryDto[] }
}

export interface LookupPodcastDto {
  readonly wrapperType: 'track'
  readonly kind: 'podcast'
  readonly collectionId: number
  readonly collectionName: string
  readonly artistName: string
  readonly artworkUrl600?: string
  readonly artworkUrl100?: string
}

export interface LookupEpisodeDto {
  readonly wrapperType: 'podcastEpisode'
  readonly trackId: number
  readonly trackName: string
  readonly description?: string
  readonly shortDescription?: string
  readonly releaseDate: string
  readonly trackTimeMillis?: number
  readonly episodeUrl?: string
}

export type LookupResultDto = LookupPodcastDto | LookupEpisodeDto

export interface LookupResponseDto {
  readonly resultCount: number
  readonly results: readonly LookupResultDto[]
}
