import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { PROGRAMAS_POSTGRADO } from '../constants/participantesConstants'

export const PROGRAMAS_SCOPE_OPTIONS = PROGRAMAS_POSTGRADO.map((prog) => ({
  value: prog.nombre,
  label: prog.nombre,
  nivel: prog.nivel,
}))

export function buildParticipantesProgramGroups(countByPrograma, unitLabel) {
  const doctorados = PROGRAMAS_POSTGRADO.filter((p) => p.nivel === 'Doctorado')
  const maestrias = PROGRAMAS_POSTGRADO.filter((p) => p.nivel === 'Maestría')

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

export function useParticipanteProgramaScope() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramValue = searchParams.get('programa')

  const programaSeleccionado = useMemo(() => {
    if (!paramValue) return null
    const match = PROGRAMAS_POSTGRADO.find((p) => p.nombre === paramValue)
    return match ? match.nombre : null
  }, [paramValue])

  const nivelPrograma = useMemo(() => {
    if (!programaSeleccionado) return ''
    return (
      PROGRAMAS_POSTGRADO.find((p) => p.nombre === programaSeleccionado)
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
