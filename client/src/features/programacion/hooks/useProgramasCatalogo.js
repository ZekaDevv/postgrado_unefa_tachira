import { useMemo } from 'react'
import { PROGRAMAS_CATALOGO } from '../constants/programacionConstants'

export function useProgramasCatalogo() {
  const programas = useMemo(
    () => PROGRAMAS_CATALOGO.map((item) => ({ ...item })),
    [],
  )

  const programasById = useMemo(() => {
    const map = {}
    programas.forEach((programa) => {
      map[programa.id] = programa
    })
    return map
  }, [programas])

  return {
    programas,
    programasById,
  }
}
