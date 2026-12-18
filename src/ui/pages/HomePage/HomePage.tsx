import type { Podcast } from '@/domain'
import { Badge } from '../../components/Badge/Badge'
import { PodcastList } from '../../components/PodcastList/PodcastList'
import { SearchInput } from '../../components/SearchInput/SearchInput'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { usePodcastFilter } from '../../hooks/usePodcastFilter'
import { useTopPodcasts } from '../../hooks/useTopPodcasts'
import styles from './HomePage.module.css'

const NO_PODCASTS: readonly Podcast[] = []

export function HomePage() {
  useDocumentTitle()
  const topPodcasts = useTopPodcasts()
  const podcasts = topPodcasts.status === 'success' ? topPodcasts.data : NO_PODCASTS
  const { query, setQuery, filteredPodcasts } = usePodcastFilter(podcasts)

  return (
    <section aria-labelledby="home-title">
      <h1 id="home-title" className="visually-hidden">
        Top music podcasts
      </h1>
      <div className={styles.toolbar}>
        <Badge label={`${filteredPodcasts.length} podcasts`}>{filteredPodcasts.length}</Badge>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Filter podcasts..."
          label="Filter podcasts by title or author"
        />
      </div>
      {topPodcasts.status === 'success' && <PodcastList podcasts={filteredPodcasts} />}
    </section>
  )
}
