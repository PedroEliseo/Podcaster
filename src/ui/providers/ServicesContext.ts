import { createContext, useContext } from 'react'
import type { Services } from '@/infrastructure/createServices'

/** Inyección de dependencias vía Context: la UI nunca instancia servicios ni conoce iTunes. */
export const ServicesContext = createContext<Services | null>(null)

export const useServices = (): Services => {
  const services = useContext(ServicesContext)
  if (!services) throw new Error('useServices must be used within a ServicesProvider')
  return services
}
