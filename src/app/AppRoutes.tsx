import { Route, Routes } from 'react-router'
import { AppLayout } from '@/ui/layout/AppLayout/AppLayout'
import { HomePage } from '@/ui/pages/HomePage/HomePage'
import { NotFoundPage } from '@/ui/pages/NotFoundPage/NotFoundPage'
import { routePatterns } from './routes'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={routePatterns.home} element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
