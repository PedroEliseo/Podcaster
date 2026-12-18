import styles from './AudioPlayer.module.css'

interface AudioPlayerProps {
  readonly src: string
  readonly title: string
}

/** Reproductor nativo HTML5, tal y como pide el enunciado. */
export function AudioPlayer({ src, title }: AudioPlayerProps) {
  return (
    <audio className={styles.player} src={src} controls preload="none" aria-label={title}>
      <track kind="captions" />
      Your browser does not support the audio element.
    </audio>
  )
}
