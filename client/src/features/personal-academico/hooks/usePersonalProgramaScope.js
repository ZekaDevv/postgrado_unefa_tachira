import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { PROGRAMAS_POSTGRADO } from '../constants/personalAcademicoConstants'

const PROGRAMAS_META = PROGRAMAS_POSTGRADO.map((nombre) => ({
  value: nombre,
  label: nombre,
  nivel: nombre.startsWith('Doctorado') ? 'Doctorado' : 'Maestría',
}))

export const PERSONAL_SCOPE_OPTIONS = PROGRAMAS_META.map((item) => ({
  value: item.value,
  label: item.label,
}))

export function buildPersonalProgramGroups(metricTextByPrograma) {
  const doctorados = PROGRAMAS_META.filter((p) => p.nivel === 'Doctorado')
  const maestrias = PROGRAMAS_META.filter((p) => p.nivel === 'Maestría')

  const mapItem = (prog) => ({
    value: prog.value,
    label: prog.label,
    metricText: metricTextByPrograma.get(prog.value) ?? '0 registros',
  })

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

export function usePersonalProgramaScope() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramValue = searchParams.get('programa')

  const programaSeleccionado = useMemo(() => {
    if (!paramValue) return null
    return PROGRAMAS_POSTGRADO.includes(paramValue) ? paramValue : null
  }, [paramValue])

  const nivelPrograma = useMemo(() => {
    if (!programaSeleccionado) return ''
    return programaSeleccionado.startsWith('Doctorado')
      ? 'Doctorado'
      : 'Maestría'
  }, [programaSeleccionado])

  const seleccionarPrograma = useCallback(
    (nombrePrograma) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (nombrePrograma) {
            next.set('programa', nombrePrograma)
          } else {
            next.delete('programa')
          }
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const limpiarPrograma = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('programa')
        return next
      },
      { replace: true },
    )
  }, [setSearchParams])

  return {
    programaSeleccionado,
    nivelPrograma,
    seleccionarPrograma,
    limpiarPrograma,
  }
}
