import type { Services } from '@/infrastructure/createServices'
import { AppProviders } from '@/ui/providers/AppProviders'
import { AppRoutes } from './AppRoutes'

interface AppProps {
  readonly services: Services
}

/** Independiente del router concreto: producción usa BrowserRouter y los tests MemoryRouter. */
export function App({ services }: AppProps) {
  return (
    <AppProviders services={services}>
      <AppRoutes />
    </AppProviders>
  )
}
