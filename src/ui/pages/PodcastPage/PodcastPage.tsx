import { Card } from '../../components/Card/Card'
import { EpisodesTable } from '../../components/EpisodesTable/EpisodesTable'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { usePodcastDetailContext } from '../../providers/PodcastDetailContext'
import styles from './PodcastPage.module.css'

export function PodcastPage() {
  const podcast = usePodcastDetailContext()
  useDocumentTitle(podcast.title)

  return (
    <Card as="section" className={styles.episodes}>
      <h1 className={styles.title}>Episodes: {podcast.episodes.length}</h1>
      <EpisodesTable podcastId={podcast.id} episodes={podcast.episodes} />
    </Card>
  )
}
