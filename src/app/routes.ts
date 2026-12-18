/** Rutas limpias (History API, sin hash). Centralizadas para no repetir strings. */
export const routes = {
  home: '/',
  podcast: (podcastId: string) => `/podcast/${podcastId}`,
  episode: (podcastId: string, episodeId: string) => `/podcast/${podcastId}/episode/${episodeId}`,
} as const

export const routePatterns = {
  home: '/',
  podcast: '/podcast/:podcastId',
  episode: 'episode/:episodeId',
} as const
