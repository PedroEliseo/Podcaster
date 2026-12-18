import type { Episode, PodcastDetail } from './models'

export const findEpisode = (podcast: PodcastDetail, episodeId: string): Episode | undefined =>
  podcast.episodes.find((episode) => episode.id === episodeId)
