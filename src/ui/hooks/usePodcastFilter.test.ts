import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { buildPodcast } from '@/test/fixtures'
import { usePodcastFilter } from './usePodcastFilter'

const podcasts = [
  buildPodcast({ id: '1', title: 'Song Exploder', author: 'Hrishikesh' }),
  buildPodcast({ id: '2', title: 'Tiny Desk', author: 'NPR' }),
]

describe('usePodcastFilter', () => {
  it('starts with every podcast and an empty query', () => {
    const { result } = renderHook(() => usePodcastFilter(podcasts))

    expect(result.current.query).toBe('')
    expect(result.current.filteredPodcasts).toEqual(podcasts)
  })

  it('updates the filtered list when the query changes', () => {
    const { result } = renderHook(() => usePodcastFilter(podcasts))

    act(() => result.current.setQuery('npr'))

    expect(result.current.filteredPodcasts.map((podcast) => podcast.id)).toEqual(['2'])
  })
})
