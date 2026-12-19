import { Outlet, useParams } from 'react-router'
import { routes } from '@/app/routes'
import { BackLink } from '../../components/BackLink/BackLink'
import { PodcastSidebar } from '../../components/PodcastSidebar/PodcastSidebar'
import { usePodcastDetail } from '../../hooks/usePodcastDetail'
import { PodcastDetailContext } from '../../providers/PodcastDetailContext'
import styles from './PodcastLayout.module.css'

/** Loads the podcast once and keeps the sidebar mounted across its child routes. */
export function PodcastLayout() {
  const { podcastId = '', episodeId } = useParams()
  const podcastDetail = usePodcastDetail(podcastId)

  if (podcastDetail.status === 'loading') return null
  if (podcastDetail.status === 'error') {
    return <p className={styles.error}>The podcast could not be loaded.</p>
  }

  const podcast = podcastDetail.data

  return (
    <PodcastDetailContext value={podcast}>
      {episodeId ? (
        <BackLink to={routes.podcast(podcast.id)}>Back to podcast</BackLink>
      ) : (
        <BackLink to={routes.home}>Back to podcasts</BackLink>
      )}
      <div className={styles.layout}>
        <PodcastSidebar podcast={podcast} />
        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </PodcastDetailContext>
  )
}
