import { useCallback } from 'react'
import type { PodcastDetail } from '@/domain'
import { useTrackLoading } from '../providers/LoadingContext'
import { useServices } from '../providers/ServicesContext'
import { useAsync, type AsyncState } from './useAsync'

export const usePodcastDetail = (podcastId: string): AsyncState<PodcastDetail> => {
  const { podcastService } = useServices()
  const load = useCallback(
    () => podcastService.getPodcastDetail(podcastId),
    [podcastService, podcastId],
  )
  const state = useAsync(load)

  useTrackLoading(state.status === 'loading')
  return state
}
