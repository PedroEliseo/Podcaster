import { describe, expect, it } from 'vitest'
import { lookupResponse, topPodcastsResponse } from '@/test/fixtures'
import { PodcastNotFoundError, toPodcasts, toPodcastWithEpisodes } from './itunesMappers'

describe('itunesMappers', () => {
  it('maps the top podcasts feed choosing the largest image', () => {
    expect(toPodcasts(topPodcastsResponse)).toEqual([
      {
        id: '788236947',
        title: 'Song Exploder',
        author: 'Hrishikesh Hirway',
        imageUrl: 'https://img/170.png',
        summary: 'Musicians take apart their songs.',
      },
    ])
  })

  it('returns an empty list when the feed has no entries', () => {
    expect(toPodcasts({ feed: {} })).toEqual([])
  })

  it('maps the lookup response into podcast info and episodes', () => {
    const result = toPodcastWithEpisodes('788236947', lookupResponse)

    expect(result.podcast).toEqual({
      id: '788236947',
      title: 'Song Exploder',
      author: 'Hrishikesh Hirway',
      imageUrl: 'https://img/600.jpg',
    })
    expect(result.episodes).toEqual([
      {
        id: '1000123',
        title: 'Wilco - Magnetized',
        description: 'Wilco formed in <a href="https://wilco.com">1994</a>.',
        releaseDate: '2015-12-03T12:00:00Z',
        durationMs: 928_000,
        audioUrl: 'https://audio/wilco.mp3',
      },
    ])
  })

  it('throws when the lookup does not contain the podcast', () => {
    expect(() => toPodcastWithEpisodes('1', { resultCount: 0, results: [] })).toThrow(
      PodcastNotFoundError,
    )
  })
})
