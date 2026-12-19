import { screen, within } from '@testing-library/react'
import type { PodcastService } from '@/application/PodcastService'
import { describe, expect, it, vi } from 'vitest'
import { buildPodcast } from '@/test/fixtures'
import { createFakePodcastService, renderApp } from '@/test/renderApp'

const podcasts = [
  buildPodcast({ id: '1', title: 'All Songs Considered', author: 'NPR' }),
  buildPodcast({ id: '2', title: 'Song Exploder', author: 'Song Exploder' }),
  buildPodcast({ id: '3', title: 'Clublife', author: 'Tiësto' }),
]

const renderHome = () =>
  renderApp(
    '/',
    createFakePodcastService({
      getTopPodcasts: vi.fn<PodcastService['getTopPodcasts']>().mockResolvedValue(podcasts),
    }),
  )

const cardTitles = () =>
  screen.getAllByRole('article').map((card) => within(card).getByRole('heading').textContent)

describe('HomePage', () => {
  it('lists the top podcasts with their title and author', async () => {
    renderHome()

    expect(await screen.findByText('All Songs Considered')).toBeInTheDocument()
    expect(screen.getByText('Author: NPR')).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(screen.getByText('Showing 3 of 3 podcasts')).toBeInTheDocument()
  })

  it('filters by title and author while typing', async () => {
    const { user } = renderHome()
    await screen.findByText('All Songs Considered')
    const input = screen.getByRole('searchbox', { name: /filter podcasts/i })

    await user.type(input, 'song')
    expect(cardTitles()).toEqual(['All Songs Considered', 'Song Exploder'])

    await user.clear(input)
    await user.type(input, 'tiesto')
    expect(cardTitles()).toEqual(['Clublife'])
    expect(screen.getByText('Showing 1 of 3 podcasts')).toBeInTheDocument()
  })

  it('shows an empty message when no podcast matches', async () => {
    const { user } = renderHome()
    await screen.findByText('All Songs Considered')

    await user.type(screen.getByRole('searchbox'), 'zzz')

    expect(screen.getByText('No podcasts match your search.')).toBeInTheDocument()
  })

  it('navigates to the podcast detail when clicking a podcast', async () => {
    const { user } = renderHome()

    await user.click(await screen.findByRole('link', { name: /song exploder/i }))

    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
  })
})
