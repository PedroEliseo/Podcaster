import { createContext, useContext } from 'react'
import type { PodcastDetail } from '@/domain'

export const PodcastDetailContext = createContext<PodcastDetail | null>(null)

export const usePodcastDetailContext = (): PodcastDetail => {
  const podcast = useContext(PodcastDetailContext)
  if (!podcast) throw new Error('usePodcastDetailContext must be used within a PodcastLayout')
  return podcast
}
