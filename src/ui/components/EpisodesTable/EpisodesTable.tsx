import { Link } from 'react-router'
import { routes } from '@/app/routes'
import type { Episode } from '@/domain'
import { formatDate, formatDuration } from '../../utils/formatters'
import { Card } from '../Card/Card'
import styles from './EpisodesTable.module.css'

interface EpisodesTableProps {
  readonly podcastId: string
  readonly episodes: readonly Episode[]
}

export function EpisodesTable({ podcastId, episodes }: EpisodesTableProps) {
  return (
    <Card className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Title</th>
            <th scope="col" className={styles.narrow}>
              Date
            </th>
            <th scope="col" className={styles.narrow}>
              Duration
            </th>
          </tr>
        </thead>
        <tbody>
          {episodes.map((episode) => (
            <tr key={episode.id}>
              <td>
                <Link to={routes.episode(podcastId, episode.id)}>{episode.title}</Link>
              </td>
              <td className={styles.narrow}>{formatDate(episode.releaseDate)}</td>
              <td className={styles.narrow}>{formatDuration(episode.durationMs)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
