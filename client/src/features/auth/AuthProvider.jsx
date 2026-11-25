import { useCallback, useEffect, useState } from 'react'
import usuariosMock from '../../data/usuariosMock.json'
import {
  AuthContext,
  readStoredSession,
  sanitizeUser,
  SESSION_STORAGE_KEY,
} from './authContext'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredSession)

  const login = useCallback((identifier, password) => {
    const normalized = String(identifier ?? '')
      .trim()
      .toLowerCase()
    const rawPassword = String(password ?? '')

    const matched = usuariosMock.find(
      (record) =>
        record.activo === true &&
        (record.usuario.toLowerCase() === normalized ||
          record.correo.toLowerCase() === normalized) &&
        record.password === rawPassword,
    )

    if (!matched) {
      return { ok: false }
    }

    const safeUser = sanitizeUser(matched)
    try {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser))
    } catch {
      // Ignore storage write errors
    }

    setUser(safeUser)
    return { ok: true, user: safeUser }
  }, [])

  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(SESSION_STORAGE_KEY)
    } catch {
      // Ignore storage removal errors
    }
    setUser(null)
  }, [])

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === SESSION_STORAGE_KEY || event.key === null) {
        setUser(readStoredSession())
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return (
    <AuthContext
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext>
  )
}
