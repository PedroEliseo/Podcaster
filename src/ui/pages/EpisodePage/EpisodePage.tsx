import { useParams } from 'react-router'
import { findEpisode } from '@/domain'
import { AudioPlayer } from '../../components/AudioPlayer/AudioPlayer'
import { Card } from '../../components/Card/Card'
import { HtmlContent } from '../../components/HtmlContent/HtmlContent'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { usePodcastDetailContext } from '../../providers/PodcastDetailContext'
import styles from './EpisodePage.module.css'

export function EpisodePage() {
  const { episodeId = '' } = useParams()
  const podcast = usePodcastDetailContext()
  const episode = findEpisode(podcast, episodeId)
  useDocumentTitle(episode?.title ?? podcast.title)

  if (!episode) {
    return (
      <Card className={styles.episode}>
        <p>Episode not found.</p>
      </Card>
    )
  }

  return (
    <Card as="article" className={styles.episode}>
      <h1 className={styles.title}>{episode.title}</h1>
      <HtmlContent className={styles.description} content={episode.description} />
      <hr className={styles.divider} />
      <AudioPlayer key={episode.id} src={episode.audioUrl} title={episode.title} />
    </Card>
  )
}
