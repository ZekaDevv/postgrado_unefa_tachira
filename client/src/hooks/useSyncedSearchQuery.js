import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router'

/**
 * Sincroniza un campo de búsqueda controlada con un parámetro de la URL
 * (`buscar` por defecto) sin perder fluidez al escribir ni bloquear el limpiado.
 */
export function useSyncedSearchQuery(paramName = 'buscar') {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramValue = searchParams.get(paramName) ?? ''
  const [draft, setDraft] = useState(null)

  const searchQuery =
    draft && draft.param === paramValue ? draft.value : paramValue

  const setSearchQuery = useCallback(
    (value) => {
      if (!value && paramValue) {
        setDraft(null)
        setSearchParams(
          (prev) => {
            const next = new URLSearchParams(prev)
            next.delete(paramName)
            return next
          },
          { replace: true },
        )
        return
      }
      setDraft({ param: paramValue, value })
    },
    [paramName, paramValue, setSearchParams],
  )

  const clearSearchDraft = useCallback(() => {
    setDraft(null)
  }, [])

  return {
    searchParams,
    setSearchParams,
    searchQuery,
    setSearchQuery,
    clearSearchDraft,
  }
}
