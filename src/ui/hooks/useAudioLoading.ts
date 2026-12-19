import { useState, type SyntheticEvent } from 'react'

/** Tracks whether an audio element is waiting for data after the user pressed play. */
export function useAudioLoading() {
  const [isLoading, setIsLoading] = useState(false)

  const start = () => setIsLoading(true)
  const stop = () => setIsLoading(false)

  const handlers = {
    onPlay: start,
    onWaiting: start,
    onPlaying: stop,
    onPause: stop,
    onError: (event: SyntheticEvent<HTMLAudioElement>) => {
      stop()
      console.error(event.currentTarget.error)
    },
  }

  return { isLoading, handlers }
}
