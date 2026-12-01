import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'unefa-postgrado-theme'
const LIGHT_THEME_COLOR = '#F8FAFC'
const DARK_THEME_COLOR = '#0B0C0E'
const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

function readStoredTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored
    }
  } catch {
    // Storage unavailable (private browsing or sandbox)
  }
  return 'light'
}

function subscribeSystemTheme(callback) {
  if (typeof window === 'undefined') return () => {}
  const mediaQuery = window.matchMedia(DARK_MEDIA_QUERY)
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

function getSystemPrefersDark() {
  if (typeof window === 'undefined') return false
  return window.matchMedia(DARK_MEDIA_QUERY).matches
}

function applyThemeToDocument(resolved) {
  if (typeof document === 'undefined') return
  const isDark = resolved === 'dark'
  document.documentElement.classList.toggle('dark', isDark)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', isDark ? DARK_THEME_COLOR : LIGHT_THEME_COLOR)
  }
}

export function useTheme() {
  const [theme, setThemeState] = useState(readStoredTheme)
  const systemPrefersDark = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemPrefersDark,
    () => false,
  )

  const resolvedTheme =
    theme === 'system' ? (systemPrefersDark ? 'dark' : 'light') : theme

  useEffect(() => {
    applyThemeToDocument(resolvedTheme)
  }, [resolvedTheme])

  const setTheme = useCallback((nextTheme) => {
    setThemeState(nextTheme)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // Ignore storage write errors
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }, [resolvedTheme, setTheme])

  return {
    theme,
    resolvedTheme,
    isDark: resolvedTheme === 'dark',
    setTheme,
    toggleTheme,
  }
}
