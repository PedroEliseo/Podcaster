import type { Episode, Podcast, PodcastDetail } from '@/domain'
import type { LookupResponseDto, TopPodcastsResponseDto } from '@/infrastructure/itunes/itunesTypes'

export const topPodcastsResponse: TopPodcastsResponseDto = {
  feed: {
    entry: [
      {
        'im:name': { label: 'Song Exploder' },
        'im:image': [
          { label: 'https://img/55.png', attributes: { height: '55' } },
          { label: 'https://img/170.png', attributes: { height: '170' } },
          { label: 'https://img/60.png', attributes: { height: '60' } },
        ],
        'im:artist': { label: 'Hrishikesh Hirway' },
        summary: { label: 'Musicians take apart their songs.' },
        id: {
          label: 'https://podcasts.apple.com/id788236947',
          attributes: { 'im:id': '788236947' },
        },
      },
    ],
  },
}

export const lookupResponse: LookupResponseDto = {
  resultCount: 2,
  results: [
    {
      wrapperType: 'track',
      kind: 'podcast',
      collectionId: 788236947,
      collectionName: 'Song Exploder',
      artistName: 'Hrishikesh Hirway',
      artworkUrl600: 'https://img/600.jpg',
      artworkUrl100: 'https://img/100.jpg',
    },
    {
      wrapperType: 'podcastEpisode',
      trackId: 1000123,
      trackName: 'Wilco - Magnetized',
      description: 'Wilco formed in <a href="https://wilco.com">1994</a>.',
      releaseDate: '2015-12-03T12:00:00Z',
      trackTimeMillis: 928_000,
      episodeUrl: 'https://audio/wilco.mp3',
    },
  ],
}

export const buildPodcast = (overrides: Partial<Podcast> = {}): Podcast => ({
  id: '1',
  title: 'All Songs Considered',
  author: 'NPR',
  imageUrl: 'https://img/1.png',
  summary: 'New music from NPR.',
  ...overrides,
})

export const buildEpisode = (overrides: Partial<Episode> = {}): Episode => ({
  id: '100',
  title: 'Wilco - Magnetized',
  description: 'Wilco formed in <strong>1994</strong>.',
  releaseDate: '2015-12-03T12:00:00Z',
  durationMs: 928_000,
  audioUrl: 'https://audio/wilco.mp3',
  ...overrides,
})

export const buildPodcastDetail = (overrides: Partial<PodcastDetail> = {}): PodcastDetail => ({
  id: '1',
  title: 'Song Exploder',
  author: 'Song Exploder',
  imageUrl: 'https://img/600.jpg',
  description: 'A podcast where musicians take apart their songs.',
  episodes: [buildEpisode()],
  ...overrides,
})
