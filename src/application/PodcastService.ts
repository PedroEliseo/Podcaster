import type { Podcast, PodcastDetail, PodcastRepository } from '@/domain'

export interface PodcastService {
  getTopPodcasts(): Promise<readonly Podcast[]>
  getPodcastDetail(podcastId: string): Promise<PodcastDetail>
}

export const createPodcastService = (repository: PodcastRepository): PodcastService => ({
  getTopPodcasts: () => repository.getTopPodcasts(),

  // The lookup endpoint has no podcast description: it only exists in the top podcasts feed.
  async getPodcastDetail(podcastId) {
    const [topPodcasts, { podcast, episodes }] = await Promise.all([
      repository.getTopPodcasts(),
      repository.getPodcastWithEpisodes(podcastId),
    ])
    const summary = topPodcasts.find((item) => item.id === podcastId)?.summary ?? ''

    return { ...podcast, description: summary, episodes }
  },
})
