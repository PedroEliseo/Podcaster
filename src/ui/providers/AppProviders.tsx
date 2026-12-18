import type { ReactNode } from 'react'
import type { Services } from '@/infrastructure/createServices'
import { LoadingProvider } from './LoadingProvider'
import { ServicesContext } from './ServicesContext'

interface AppProvidersProps {
  readonly services: Services
  readonly children: ReactNode
}

export function AppProviders({ services, children }: AppProvidersProps) {
  return (
    <ServicesContext value={services}>
      <LoadingProvider>{children}</LoadingProvider>
    </ServicesContext>
  )
}
