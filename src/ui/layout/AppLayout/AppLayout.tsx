import { Outlet } from 'react-router'
import { Header } from '../../components/Header/Header'
import { useScrollToTopOnNavigation } from '../../hooks/useScrollToTopOnNavigation'
import styles from './AppLayout.module.css'

export function AppLayout() {
  useScrollToTopOnNavigation()

  return (
    <div className={styles.container}>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
