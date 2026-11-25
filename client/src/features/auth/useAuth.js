import { use } from 'react'
import { AuthContext } from './authContext'

export function useAuth() {
  const context = use(AuthContext)
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de un AuthProvider.')
  }
  return context
}
