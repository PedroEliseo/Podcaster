import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { PodcastService } from '@/application/PodcastService'
import type { Podcast } from '@/domain'
import { deferred } from '@/test/deferred'
import { buildEpisode, buildPodcastDetail } from '@/test/fixtures'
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

  it('does not show the indicator on the first page load without data to fetch', () => {
    renderApp('/unknown')

    expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument()
  })

  it('shows the indicator on navigations that need no data and hides it afterwards', async () => {
    const podcast = buildPodcastDetail({
      id: '42',
      episodes: [buildEpisode({ id: '7', title: 'Wilco - Magnetized' })],
    })
    const { user } = renderApp(
      '/podcast/42',
      createFakePodcastService({
        getPodcastDetail: vi.fn<PodcastService['getPodcastDetail']>().mockResolvedValue(podcast),
      }),
    )
    await screen.findByRole('table')
    await waitFor(() => expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument())

    await user.click(screen.getByRole('link', { name: 'Wilco - Magnetized' }))

    expect(screen.getByTestId('loading-indicator')).toBeInTheDocument()
    await waitFor(() => expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument())
  })
})
