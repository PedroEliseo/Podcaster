import { Link } from 'react-router'
import { routes } from '@/app/routes'
import type { PodcastDetail } from '@/domain'
import { Card } from '../Card/Card'
import styles from './PodcastSidebar.module.css'

interface PodcastSidebarProps {
  readonly podcast: PodcastDetail
}

export function PodcastSidebar({ podcast }: PodcastSidebarProps) {
  const podcastUrl = routes.podcast(podcast.id)

  return (
    <Card as="aside" className={styles.sidebar} aria-label="Podcast information">
      <Link to={podcastUrl} className={styles.imageLink} aria-label={podcast.title}>
        <img className={styles.image} src={podcast.imageUrl} alt="" width={170} height={170} />
      </Link>
      <div className={styles.section}>
        <h2 className={styles.title}>
          <Link to={podcastUrl}>{podcast.title}</Link>
        </h2>
        <p className={styles.author}>
          <Link to={podcastUrl}>by {podcast.author}</Link>
        </p>
        <p className={styles.episodes}>Episodes: {podcast.episodes.length}</p>
      </div>
      {podcast.description && (
        <div className={styles.section}>
          <h3 className={styles.descriptionTitle}>Description:</h3>
          <p className={styles.description}>{podcast.description}</p>
        </div>
      )}
    </Card>
  )
}
