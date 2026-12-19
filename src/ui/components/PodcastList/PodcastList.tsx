import type { Podcast } from '@/domain'
import { PodcastCard } from '../PodcastCard/PodcastCard'
import styles from './PodcastList.module.css'

interface PodcastListProps {
  readonly podcasts: readonly Podcast[]
}

export function PodcastList({ podcasts }: PodcastListProps) {
  if (podcasts.length === 0) {
    return <p className={styles.empty}>No podcasts match your search.</p>
  }

  return (
    <ul className={styles.grid}>
      {podcasts.map((podcast) => (
        <li key={podcast.id} className={styles.item}>
          <PodcastCard podcast={podcast} />
        </li>
      ))}
    </ul>
  )
}
