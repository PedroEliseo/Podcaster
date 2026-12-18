import { useCallback } from 'react'
import type { Podcast } from '@/domain'
import { useTrackLoading } from '../providers/LoadingContext'
import { useServices } from '../providers/ServicesContext'
import { useAsync, type AsyncState } from './useAsync'

export const useTopPodcasts = (): AsyncState<readonly Podcast[]> => {
  const { podcastService } = useServices()
  const load = useCallback(() => podcastService.getTopPodcasts(), [podcastService])
  const state = useAsync(load)

  useTrackLoading(state.status === 'loading')
  return state
}
