import type { Podcast, PodcastDetail, PodcastRepository } from '@/domain'

/** Casos de uso de la aplicación. La UI solo conoce esta interfaz. */
export interface PodcastService {
  getTopPodcasts(): Promise<readonly Podcast[]>
  getPodcastDetail(podcastId: string): Promise<PodcastDetail>
}

export const createPodcastService = (repository: PodcastRepository): PodcastService => ({
  getTopPodcasts: () => repository.getTopPodcasts(),

  /**
   * El servicio de lookup de iTunes no devuelve la descripción del podcast;
   * solo está en el ranking (`summary`). Se combinan ambos orígenes, ambos cacheados.
   */
  async getPodcastDetail(podcastId) {
    const [topPodcasts, { podcast, episodes }] = await Promise.all([
      repository.getTopPodcasts(),
      repository.getPodcastWithEpisodes(podcastId),
    ])
    const summary = topPodcasts.find((item) => item.id === podcastId)?.summary ?? ''

    return { ...podcast, description: summary, episodes }
  },
})
