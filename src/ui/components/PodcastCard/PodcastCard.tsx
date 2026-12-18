import { Link } from 'react-router'
import type { Podcast } from '@/domain'
import { routes } from '@/app/routes'
import { Card } from '../Card/Card'
import styles from './PodcastCard.module.css'

interface PodcastCardProps {
  readonly podcast: Podcast
}

export function PodcastCard({ podcast }: PodcastCardProps) {
  return (
    <Card as="article" className={styles.card}>
      <Link to={routes.podcast(podcast.id)} className={styles.link}>
        <img
          className={styles.image}
          src={podcast.imageUrl}
          alt=""
          loading="lazy"
          width={110}
          height={110}
        />
        <h2 className={styles.title}>{podcast.title}</h2>
        <p className={styles.author}>Author: {podcast.author}</p>
      </Link>
    </Card>
  )
}
