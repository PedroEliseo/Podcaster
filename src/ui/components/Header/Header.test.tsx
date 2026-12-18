import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { PodcastService } from '@/application/PodcastService'
import type { Podcast } from '@/domain'
import { deferred } from '@/test/deferred'
import { createFakePodcastService, renderApp } from '@/test/renderApp'

describe('Header', () => {
  it('links the app title to the home view', () => {
    renderApp('/unknown')

    expect(screen.getByRole('link', { name: 'Podcaster' })).toHaveAttribute('href', '/')
  })

  it('shows the loading indicator until the view data has loaded', async () => {
    const request = deferred<readonly Podcast[]>()
    renderApp(
      '/',
      createFakePodcastService({
        getTopPodcasts: vi.fn<PodcastService['getTopPodcasts']>().mockReturnValue(request.promise),
      }),
    )

    expect(screen.getByTestId('loading-indicator')).toBeInTheDocument()

    request.resolve([])
    await waitFor(() => expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument())
  })
})
