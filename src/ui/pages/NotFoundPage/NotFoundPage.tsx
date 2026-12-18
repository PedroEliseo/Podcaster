import { Link } from 'react-router'
import { routes } from '@/app/routes'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  useDocumentTitle('Not found')

  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Page not found</h1>
      <Link to={routes.home}>Back to podcasts</Link>
    </section>
  )
}
