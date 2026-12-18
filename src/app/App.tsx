import type { Services } from '@/infrastructure/createServices'
import { AppProviders } from '@/ui/providers/AppProviders'
import { AppRoutes } from './AppRoutes'

interface AppProps {
  readonly services: Services
}

/** The router is provided by the caller: BrowserRouter in main.tsx, MemoryRouter in tests. */
export function App({ services }: AppProps) {
  return (
    <AppProviders services={services}>
      <AppRoutes />
    </AppProviders>
  )
}
