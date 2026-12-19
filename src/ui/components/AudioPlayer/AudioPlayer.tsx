import { useAudioLoading } from '../../hooks/useAudioLoading'
import styles from './AudioPlayer.module.css'

interface AudioPlayerProps {
  readonly src: string
  readonly title: string
}

export function AudioPlayer({ src, title }: AudioPlayerProps) {
  const { isLoading, handlers } = useAudioLoading()

  return (
    <div>
      <audio
        className={styles.player}
        src={src}
        controls
        preload="none"
        aria-label={title}
        {...handlers}
      >
        <track kind="captions" />
        Your browser does not support the audio element.
      </audio>
      <output aria-live="polite" className={styles.status}>
        {isLoading && (
          <>
            <span className={styles.spinner} aria-hidden="true" />
            Loading audio…
          </>
        )}
      </output>
    </div>
  )
}
