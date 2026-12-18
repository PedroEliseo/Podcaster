import type { PodcastRepository } from '@/domain'
import type { HttpClient } from '../http/HttpClient'
import { toPodcasts, toPodcastWithEpisodes } from './itunesMappers'
import type { LookupResponseDto, TopPodcastsResponseDto } from './itunesTypes'

const ITUNES_BASE_URL = 'https://itunes.apple.com'
const MUSIC_GENRE_ID = 1310
const TOP_LIMIT = 100
const EPISODES_LIMIT = 20

export const itunesUrls = {
  topPodcasts: `${ITUNES_BASE_URL}/us/rss/toppodcasts/limit=${TOP_LIMIT}/genre=${MUSIC_GENRE_ID}/json`,
  lookup: (podcastId: string) =>
    `${ITUNES_BASE_URL}/lookup?id=${encodeURIComponent(podcastId)}&media=podcast&entity=podcastEpisode&limit=${EPISODES_LIMIT}`,
} as const

/** Adaptador del puerto `PodcastRepository` contra la API pública de iTunes. */
export const createItunesPodcastRepository = (http: HttpClient): PodcastRepository => ({
  async getTopPodcasts() {
    return toPodcasts(await http.getJson<TopPodcastsResponseDto>(itunesUrls.topPodcasts))
  },
  async getPodcastWithEpisodes(podcastId) {
    const response = await http.getJson<LookupResponseDto>(itunesUrls.lookup(podcastId))
    return toPodcastWithEpisodes(podcastId, response)
  },
})
