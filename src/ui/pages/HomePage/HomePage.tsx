import type { Podcast } from '@/domain'
import { Card } from '../../components/Card/Card'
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
      <Card className={styles.panel}>
        <h1 id="home-title" className={styles.title}>
          Top music podcasts
        </h1>
        <p className={styles.subtitle}>The 100 most popular music podcasts on Apple Podcasts.</p>
        <div className={styles.toolbar}>
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Filter by title or author..."
            label="Filter podcasts by title or author"
          />
          {topPodcasts.status === 'success' && (
            <output aria-live="polite" className={styles.count}>
              Showing {filteredPodcasts.length} of {podcasts.length} podcasts
            </output>
          )}
        </div>
      </Card>
      {topPodcasts.status === 'success' && <PodcastList podcasts={filteredPodcasts} />}
    </section>
  )
}
