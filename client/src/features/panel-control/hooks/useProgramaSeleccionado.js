import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { PROGRAMAS_POSTGRADO } from '../constants/panelControlConstants'

export function useProgramaSeleccionado() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramValue = searchParams.get('programa')

  const programaSeleccionado = useMemo(() => {
    if (!paramValue) return null
    const match = PROGRAMAS_POSTGRADO.find((p) => p.nombre === paramValue)
    return match ? match.nombre : null
  }, [paramValue])

  const seleccionarPrograma = useCallback(
    (nombrePrograma) => {
      const next = new URLSearchParams(searchParams)
      if (nombrePrograma) {
        next.set('programa', nombrePrograma)
      } else {
        next.delete('programa')
      }
      setSearchParams(next, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  const limpiarPrograma = useCallback(() => {
    const next = new URLSearchParams(searchParams)
    next.delete('programa')
    setSearchParams(next, { replace: true })
  }, [searchParams, setSearchParams])

  return {
    programaSeleccionado,
    seleccionarPrograma,
    limpiarPrograma,
  }
}
