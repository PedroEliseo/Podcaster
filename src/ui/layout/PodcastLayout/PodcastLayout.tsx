import { Outlet, useParams } from 'react-router'
import { PodcastSidebar } from '../../components/PodcastSidebar/PodcastSidebar'
import { usePodcastDetail } from '../../hooks/usePodcastDetail'
import { PodcastDetailContext } from '../../providers/PodcastDetailContext'
import styles from './PodcastLayout.module.css'

/**
 * Layout de las rutas `/podcast/:podcastId/*`. Carga el podcast una sola vez y
 * mantiene la barra lateral montada al navegar entre listado y episodio.
 */
export function PodcastLayout() {
  const { podcastId = '' } = useParams()
  const podcastDetail = usePodcastDetail(podcastId)

  if (podcastDetail.status === 'loading') return null
  if (podcastDetail.status === 'error') {
    return <p className={styles.error}>The podcast could not be loaded.</p>
  }

  const podcast = podcastDetail.data

  return (
    <PodcastDetailContext value={podcast}>
      <div className={styles.layout}>
        <PodcastSidebar podcast={podcast} />
        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </PodcastDetailContext>
  )
}
