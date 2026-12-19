import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AudioPlayer } from './AudioPlayer'

const renderPlayer = () => {
  const { container } = render(<AudioPlayer src="https://audio/episode.mp3" title="Episode" />)
  const audio = container.querySelector('audio')
  if (!audio) throw new Error('audio element not rendered')
  return audio
}

describe('AudioPlayer', () => {
  it('does not show the loading message before playing', () => {
    renderPlayer()

    expect(screen.queryByText('Loading audio…')).not.toBeInTheDocument()
  })

  it('shows the loading message until the audio starts playing', () => {
    const audio = renderPlayer()

    fireEvent.play(audio)
    expect(screen.getByText('Loading audio…')).toBeInTheDocument()

    fireEvent.playing(audio)
    expect(screen.queryByText('Loading audio…')).not.toBeInTheDocument()
  })

  it('shows the loading message again while buffering', () => {
    const audio = renderPlayer()

    fireEvent.playing(audio)
    fireEvent.waiting(audio)

    expect(screen.getByText('Loading audio…')).toBeInTheDocument()
  })

  it('hides the loading message when paused', () => {
    const audio = renderPlayer()

    fireEvent.play(audio)
    fireEvent.pause(audio)

    expect(screen.queryByText('Loading audio…')).not.toBeInTheDocument()
  })

  it('hides the loading message and logs the error when the audio fails', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const audio = renderPlayer()

    fireEvent.play(audio)
    fireEvent.error(audio)

    expect(screen.queryByText('Loading audio…')).not.toBeInTheDocument()
    expect(consoleError).toHaveBeenCalled()
  })
})
