import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'
import type { PodcastService } from '@/application/PodcastService'
import { App } from '@/app/App'
import { buildPodcast, buildPodcastDetail } from './fixtures'

export const createFakePodcastService = (
  overrides: Partial<PodcastService> = {},
): PodcastService => ({
  getTopPodcasts: vi.fn<PodcastService['getTopPodcasts']>().mockResolvedValue([buildPodcast()]),
  getPodcastDetail: vi
    .fn<PodcastService['getPodcastDetail']>()
    .mockResolvedValue(buildPodcastDetail()),
  ...overrides,
})

/** Renderiza la app completa (providers + rutas) en una URL concreta con servicios falsos. */
export const renderApp = (route = '/', podcastService = createFakePodcastService()) => ({
  user: userEvent.setup(),
  podcastService,
  ...render(
    <MemoryRouter initialEntries={[route]}>
      <App services={{ podcastService }} />
    </MemoryRouter>,
  ),
})
