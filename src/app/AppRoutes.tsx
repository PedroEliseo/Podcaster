import { Route, Routes } from 'react-router'
import { AppLayout } from '@/ui/layout/AppLayout/AppLayout'
import { PodcastLayout } from '@/ui/layout/PodcastLayout/PodcastLayout'
import { HomePage } from '@/ui/pages/HomePage/HomePage'
import { NotFoundPage } from '@/ui/pages/NotFoundPage/NotFoundPage'
import { PodcastPage } from '@/ui/pages/PodcastPage/PodcastPage'
import { routePatterns } from './routes'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={routePatterns.home} element={<HomePage />} />
        <Route path={routePatterns.podcast} element={<PodcastLayout />}>
          <Route index element={<PodcastPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
