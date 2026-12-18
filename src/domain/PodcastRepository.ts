import type { Podcast, PodcastWithEpisodes } from './models'

export interface PodcastRepository {
  getTopPodcasts(): Promise<readonly Podcast[]>
  getPodcastWithEpisodes(podcastId: string): Promise<PodcastWithEpisodes>
}
