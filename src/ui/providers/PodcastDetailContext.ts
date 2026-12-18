import { createContext, useContext } from 'react'
import type { PodcastDetail } from '@/domain'

/**
 * Comparte el podcast cargado por `PodcastLayout` con sus rutas hijas
 * (listado y detalle de episodio) sin volver a pedirlo ni hacer prop drilling.
 */
export const PodcastDetailContext = createContext<PodcastDetail | null>(null)

export const usePodcastDetailContext = (): PodcastDetail => {
  const podcast = useContext(PodcastDetailContext)
  if (!podcast) throw new Error('usePodcastDetailContext must be used within a PodcastLayout')
  return podcast
}
