import { screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { PodcastService } from '@/application/PodcastService'
import { buildEpisode, buildPodcastDetail } from '@/test/fixtures'
import { createFakePodcastService, renderApp } from '@/test/renderApp'

const podcast = buildPodcastDetail({
  id: '42',
  title: 'Song Exploder',
  author: 'Hrishikesh Hirway',
  episodes: [
    buildEpisode({
      id: '7',
      title: 'Wilco - Magnetized',
      description:
        'Wilco formed in <strong>1994</strong>. Sponsored by <a href="https://lynda.com">lynda.com</a><script>window.hacked = true</script>',
      audioUrl: 'https://audio/wilco.mp3',
    }),
    buildEpisode({ id: '8', title: 'Plain', description: 'Line one\nLine two' }),
  ],
})

const renderEpisode = (episodeId: string) =>
  renderApp(
    `/podcast/42/episode/${episodeId}`,
    createFakePodcastService({
      getPodcastDetail: vi.fn<PodcastService['getPodcastDetail']>().mockResolvedValue(podcast),
    }),
  )

describe('EpisodePage', () => {
  it('shows the episode title and a native audio player', async () => {
    const { container } = renderEpisode('7')

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Wilco - Magnetized' }),
    ).toBeInTheDocument()
    const audio = container.querySelector('audio')
    expect(audio).toHaveAttribute('src', 'https://audio/wilco.mp3')
    expect(audio).toHaveAttribute('controls')
  })

  it('renders the description HTML interpreted and sanitized', async () => {
    renderEpisode('7')
    const episode = await screen.findByRole('article')

    expect(within(episode).getByText('1994').tagName).toBe('STRONG')
    expect(within(episode).getByRole('link', { name: 'lynda.com' })).toHaveAttribute(
      'href',
      'https://lynda.com',
    )
    expect(episode.querySelector('script')).toBeNull()
  })

  it('keeps the shared sidebar with links back to the podcast', async () => {
    renderEpisode('7')
    const sidebar = await screen.findByRole('complementary', { name: 'Podcast information' })

    expect(within(sidebar).getByRole('link', { name: 'by Hrishikesh Hirway' })).toHaveAttribute(
      'href',
      '/podcast/42',
    )
  })

  it('shows a back link that returns to the podcast detail', async () => {
    const { user } = renderEpisode('7')

    const backLink = await screen.findByRole('link', { name: 'Back to podcast' })
    expect(backLink).toHaveAttribute('href', '/podcast/42')
    expect(screen.queryByRole('link', { name: 'Back to podcasts' })).not.toBeInTheDocument()

    await user.click(backLink)

    expect(await screen.findByRole('table')).toBeInTheDocument()
  })

  it('renders plain text descriptions as text', async () => {
    renderEpisode('8')

    expect(await screen.findByText(/Line one\s+Line two/)).toBeInTheDocument()
  })

  it('shows a message when the episode does not exist', async () => {
    renderEpisode('999')

    expect(await screen.findByText('Episode not found.')).toBeInTheDocument()
  })

  it('navigates back to the podcast detail from the sidebar', async () => {
    const { user } = renderEpisode('7')
    const sidebar = await screen.findByRole('complementary', { name: 'Podcast information' })

    await user.click(within(sidebar).getByRole('link', { name: 'by Hrishikesh Hirway' }))

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Song Exploder' }),
    ).toBeInTheDocument()
  })
})
