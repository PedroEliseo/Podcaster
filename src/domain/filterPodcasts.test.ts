import { describe, expect, it } from 'vitest'
import { buildPodcast } from '@/test/fixtures'
import { filterPodcasts } from './filterPodcasts'

const podcasts = [
  buildPodcast({ id: '1', title: 'All Songs Considered', author: 'NPR' }),
  buildPodcast({ id: '2', title: 'Clublife', author: 'Tiësto' }),
  buildPodcast({ id: '3', title: 'Song Exploder', author: 'Hrishikesh Hirway' }),
]

const ids = (result: ReturnType<typeof filterPodcasts>) => result.map((podcast) => podcast.id)

describe('filterPodcasts', () => {
  it('returns every podcast when the query is empty or blank', () => {
    expect(filterPodcasts(podcasts, '')).toBe(podcasts)
    expect(filterPodcasts(podcasts, '   ')).toBe(podcasts)
  })

  it('matches the title case-insensitively', () => {
    expect(ids(filterPodcasts(podcasts, 'SONG'))).toEqual(['1', '3'])
  })

  it('matches the author', () => {
    expect(ids(filterPodcasts(podcasts, 'npr'))).toEqual(['1'])
  })

  it('ignores accents in both query and data', () => {
    expect(ids(filterPodcasts(podcasts, 'tiesto'))).toEqual(['2'])
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterPodcasts(podcasts, 'zzz')).toEqual([])
  })
})
