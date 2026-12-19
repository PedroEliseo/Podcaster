import { screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { PodcastService } from '@/application/PodcastService'
import { buildEpisode, buildPodcastDetail } from '@/test/fixtures'
import { createFakePodcastService, renderApp } from '@/test/renderApp'

const podcast = buildPodcastDetail({
  id: '42',
  title: 'Song Exploder',
  author: 'Hrishikesh Hirway',
  description: 'Musicians take apart their songs.',
  episodes: [
    buildEpisode({
      id: '1',
      title: 'KT Tunstall - Suddenly I See',
      releaseDate: '2016-03-01T12:00:00Z',
      durationMs: 840_000,
    }),
    buildEpisode({ id: '2', title: 'Wilco - Magnetized' }),
  ],
})

const renderPodcastPage = () =>
  renderApp(
    '/podcast/42',
    createFakePodcastService({
      getPodcastDetail: vi.fn<PodcastService['getPodcastDetail']>().mockResolvedValue(podcast),
    }),
  )

describe('PodcastPage', () => {
  it('requests the podcast from the url', async () => {
    const { podcastService } = renderPodcastPage()

    await screen.findByRole('heading', { level: 1, name: 'Song Exploder' })
    expect(podcastService.getPodcastDetail).toHaveBeenCalledWith('42')
  })

  it('shows the sidebar with image, title, author and description linking to the podcast', async () => {
    renderPodcastPage()
    const sidebar = await screen.findByRole('complementary', { name: 'Podcast information' })

    expect(within(sidebar).getByText('Musicians take apart their songs.')).toBeInTheDocument()
    for (const name of ['Song Exploder', 'by Hrishikesh Hirway']) {
      expect(within(sidebar).getAllByRole('link', { name })[0]).toHaveAttribute(
        'href',
        '/podcast/42',
      )
    }
  })

  it('shows the episode count in the sidebar', async () => {
    renderPodcastPage()
    const sidebar = await screen.findByRole('complementary', { name: 'Podcast information' })

    expect(within(sidebar).getByText('Episodes: 2')).toBeInTheDocument()
  })

  it('shows the podcast title as the heading of the episode list', async () => {
    renderPodcastPage()

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Song Exploder' }),
    ).toBeInTheDocument()
  })

  it('lists the episodes with title, date and duration', async () => {
    renderPodcastPage()
    await screen.findByRole('table')

    const firstRow = screen.getAllByRole('row')[1]
    expect(firstRow).toBeDefined()
    const cells = within(firstRow as HTMLElement).getAllByRole('cell')
    expect(cells.map((cell) => cell.textContent)).toEqual([
      'KT Tunstall - Suddenly I See',
      '1/3/2016',
      '14:00',
    ])
  })

  it('links each episode title to its detail view', async () => {
    renderPodcastPage()

    expect(await screen.findByRole('link', { name: 'Wilco - Magnetized' })).toHaveAttribute(
      'href',
      '/podcast/42/episode/2',
    )
  })

  it('shows a back link that returns to the podcast list', async () => {
    const { user } = renderPodcastPage()

    const backLink = await screen.findByRole('link', { name: 'Back to podcasts' })
    expect(backLink).toHaveAttribute('href', '/')

    await user.click(backLink)

    expect(await screen.findByRole('searchbox', { name: /filter podcasts/i })).toBeInTheDocument()
  })

  it('logs the error to the console when the podcast fails to load', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    const error = new Error('Network down')
    renderApp(
      '/podcast/42',
      createFakePodcastService({
        getPodcastDetail: vi.fn<PodcastService['getPodcastDetail']>().mockRejectedValue(error),
      }),
    )

    expect(await screen.findByText('The podcast could not be loaded.')).toBeInTheDocument()
    expect(consoleError).toHaveBeenCalledWith(error)
  })
})
