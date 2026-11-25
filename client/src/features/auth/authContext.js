import { createContext } from 'react'

export const SESSION_STORAGE_KEY = 'unefa-postgrado-session'

export const AuthContext = createContext(null)

const ROLE_LABELS = {
  ADMINISTRADOR: 'Administrador',
}

export function sanitizeUser(record) {
  if (!record || typeof record !== 'object') return null

  return {
    id: record.id,
    usuario: record.usuario,
    cedula: record.cedula,
    nombres: record.nombres,
    apellidos: record.apellidos,
    cargo: record.cargo,
    correo: record.correo,
    rol: record.rol,
    nucleo: record.nucleo,
    activo: record.activo,
  }
}

export function readStoredSession() {
  if (typeof window === 'undefined') return null

  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !parsed.id ||
      !parsed.usuario ||
      !parsed.nombres ||
      !parsed.rol ||
      parsed.activo !== true
    ) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY)
      return null
    }

    return sanitizeUser(parsed)
  } catch {
    try {
      window.localStorage.removeItem(SESSION_STORAGE_KEY)
    } catch {
      // Ignore storage cleanup errors
    }
    return null
  }
}

export function getUserFullName(user) {
  if (!user) return ''
  return `${user.nombres ?? ''} ${user.apellidos ?? ''}`.trim()
}

export function formatUserRole(rol) {
  if (!rol || typeof rol !== 'string') return ''
  const normalized = rol.trim().toUpperCase()
  const formatted =
    ROLE_LABELS[normalized] ??
    normalized
      .toLowerCase()
      .split(/[\s_]+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')

  return formatted
}
