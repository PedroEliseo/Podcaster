import type { Podcast } from './models'

const normalize = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()

/** Filtra por título o autor, sin distinguir mayúsculas ni acentos. */
export const filterPodcasts = (podcasts: readonly Podcast[], query: string): readonly Podcast[] => {
  const normalizedQuery = normalize(query)
  if (normalizedQuery === '') return podcasts

  return podcasts.filter(
    (podcast) =>
      normalize(podcast.title).includes(normalizedQuery) ||
      normalize(podcast.author).includes(normalizedQuery),
  )
}
