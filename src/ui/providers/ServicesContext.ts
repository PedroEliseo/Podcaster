import { createContext, useContext } from 'react'
import type { Services } from '@/infrastructure/createServices'

export const ServicesContext = createContext<Services | null>(null)

export const useServices = (): Services => {
  const services = useContext(ServicesContext)
  if (!services) throw new Error('useServices must be used within a ServicesProvider')
  return services
}
