/**
 * Crea un almacén reactivo sincronizado con `localStorage` compatible con
 * `useSyncExternalStore`, manteniendo una referencia inmutable del snapshot.
 */
export function createLocalStore({ storageKey, initialData, normalize }) {
  const normalizeItem = typeof normalize === 'function' ? normalize : (x) => x

  function loadInitialRecords() {
    const fallback = initialData.map(normalizeItem)
    if (typeof window === 'undefined') return fallback

    try {
      const raw = window.localStorage.getItem(storageKey)
      if (!raw) return fallback
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed) || parsed.length === 0) return fallback
      return parsed.map(normalizeItem)
    } catch {
      return fallback
    }
  }

  let recordsStore = loadInitialRecords()
  const listeners = new Set()

  function setRecords(updater) {
    const nextRecords =
      typeof updater === 'function' ? updater(recordsStore) : updater
    recordsStore = nextRecords

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(nextRecords))
      } catch {
        // Ignorar errores de cuota o modo privado
      }
    }

    listeners.forEach((listener) => listener())
    return recordsStore
  }

  function subscribe(listener) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  function getSnapshot() {
    return recordsStore
  }

  return {
    subscribe,
    getSnapshot,
    setRecords,
  }
}
