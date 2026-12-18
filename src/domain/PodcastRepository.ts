import type { Podcast, PodcastWithEpisodes } from './models'

/**
 * Puerto (patrón Repository) que abstrae el origen de los datos.
 * La capa de aplicación depende de esta interfaz y no de iTunes (principio de inversión de dependencias).
 */
export interface PodcastRepository {
  getTopPodcasts(): Promise<readonly Podcast[]>
  getPodcastWithEpisodes(podcastId: string): Promise<PodcastWithEpisodes>
}
