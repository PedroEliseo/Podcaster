import { Link } from 'react-router'
import { useLoading } from '../../providers/LoadingContext'
import { LoadingIndicator } from '../LoadingIndicator/LoadingIndicator'
import styles from './Header.module.css'

export function Header() {
  const { isLoading } = useLoading()

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.title}>
        Podcaster
      </Link>
      <LoadingIndicator visible={isLoading} />
    </header>
  )
}
