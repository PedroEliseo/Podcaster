import { Outlet } from 'react-router'
import { Header } from '../../components/Header/Header'
import { useNavigationIndicator } from '../../hooks/useNavigationIndicator'
import { useScrollToTopOnNavigation } from '../../hooks/useScrollToTopOnNavigation'
import styles from './AppLayout.module.css'

export function AppLayout() {
  useScrollToTopOnNavigation()
  useNavigationIndicator()

  return (
    <>
      <Header />
      <main className={styles.container}>
        <Outlet />
      </main>
    </>
  )
}
