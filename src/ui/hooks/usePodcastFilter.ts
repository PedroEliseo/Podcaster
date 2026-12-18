import { useMemo, useState } from 'react'
import { filterPodcasts, type Podcast } from '@/domain'

/** Filtrado inmediato: se recalcula en cada pulsación (estado local síncrono + memo). */
export const usePodcastFilter = (podcasts: readonly Podcast[]) => {
  const [query, setQuery] = useState('')
  const filteredPodcasts = useMemo(() => filterPodcasts(podcasts, query), [podcasts, query])

  return { query, setQuery, filteredPodcasts } as const
}
