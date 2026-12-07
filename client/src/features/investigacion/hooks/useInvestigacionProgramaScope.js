import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { PROGRAMAS_INVESTIGACION } from '../constants/investigacionConstants'

export const INVESTIGACION_SCOPE_OPTIONS = PROGRAMAS_INVESTIGACION.map(
  (prog) => ({
    value: prog.nombre,
    label: prog.nombre,
    nivel: prog.nivel,
  }),
)

export function buildInvestigacionProgramGroups(countByPrograma, unitLabel) {
  const doctorados = PROGRAMAS_INVESTIGACION.filter(
    (p) => p.nivel === 'Doctorado',
  )
  const maestrias = PROGRAMAS_INVESTIGACION.filter(
    (p) => p.nivel === 'Maestría',
  )

  const mapItem = (prog) => {
    const count = countByPrograma.get(prog.nombre) ?? 0
    return {
      value: prog.nombre,
      label: prog.nombre,
      metricText: `${count} ${unitLabel}`,
    }
  }

  return [
    {
      label: 'Doctorados',
      iconType: 'doctorado',
      items: doctorados.map(mapItem),
    },
    {
      label: 'Maestrías',
      iconType: 'maestria',
      items: maestrias.map(mapItem),
    },
  ]
}

export function useInvestigacionProgramaScope() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramValue = searchParams.get('programa')

  const programaSeleccionado = useMemo(() => {
    if (!paramValue) return null
    const match = PROGRAMAS_INVESTIGACION.find((p) => p.nombre === paramValue)
    return match ? match.nombre : null
  }, [paramValue])

  const nivelPrograma = useMemo(() => {
    if (!programaSeleccionado) return ''
    return (
      PROGRAMAS_INVESTIGACION.find((p) => p.nombre === programaSeleccionado)
        ?.nivel ?? 'Postgrado'
    )
  }, [programaSeleccionado])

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
    nivelPrograma,
    seleccionarPrograma,
    limpiarPrograma,
  }
}
