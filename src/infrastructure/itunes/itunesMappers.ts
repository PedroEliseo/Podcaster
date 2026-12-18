import type { Episode, Podcast, PodcastWithEpisodes } from '@/domain'
import type {
  LookupEpisodeDto,
  LookupPodcastDto,
  LookupResponseDto,
  LookupResultDto,
  TopPodcastEntryDto,
  TopPodcastsResponseDto,
} from './itunesTypes'

/** Patrón Adapter/Mapper: traduce DTOs de iTunes a modelos de dominio. */

const largestImage = (images: TopPodcastEntryDto['im:image']): string =>
  images.reduce<{ url: string; height: number }>(
    (largest, image) => {
      const height = Number(image.attributes.height)
      return height > largest.height ? { url: image.label, height } : largest
    },
    { url: '', height: -1 },
  ).url

export const toPodcast = (entry: TopPodcastEntryDto): Podcast => ({
  id: entry.id.attributes['im:id'],
  title: entry['im:name'].label,
  author: entry['im:artist'].label,
  imageUrl: largestImage(entry['im:image']),
  summary: entry.summary?.label ?? '',
})

export const toPodcasts = (response: TopPodcastsResponseDto): readonly Podcast[] =>
  (response.feed.entry ?? []).map(toPodcast)

export const toEpisode = (dto: LookupEpisodeDto): Episode => ({
  id: String(dto.trackId),
  title: dto.trackName,
  description: dto.description ?? dto.shortDescription ?? '',
  releaseDate: dto.releaseDate,
  durationMs: dto.trackTimeMillis ?? null,
  audioUrl: dto.episodeUrl ?? '',
})

const isPodcast = (result: LookupResultDto): result is LookupPodcastDto =>
  result.wrapperType === 'track'

const isEpisode = (result: LookupResultDto): result is LookupEpisodeDto =>
  result.wrapperType === 'podcastEpisode'

export class PodcastNotFoundError extends Error {
  constructor(podcastId: string) {
    super(`Podcast ${podcastId} not found`)
    this.name = 'PodcastNotFoundError'
  }
}

export const toPodcastWithEpisodes = (
  podcastId: string,
  response: LookupResponseDto,
): PodcastWithEpisodes => {
  const podcast = response.results.find(isPodcast)
  if (!podcast) throw new PodcastNotFoundError(podcastId)

  return {
    podcast: {
      id: String(podcast.collectionId),
      title: podcast.collectionName,
      author: podcast.artistName,
      imageUrl: podcast.artworkUrl600 ?? podcast.artworkUrl100 ?? '',
    },
    episodes: response.results.filter(isEpisode).map(toEpisode),
  }
}
