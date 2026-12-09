import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'

const SCOPE_META = [
  {
    value: 'Doctorado en Innovaciones Educativas',
    label: 'Doctorado en Innovaciones Educativas',
    group: 'Doctorados',
    badge: 'Doctorado',
  },
  {
    value: 'Doctorado en Ciencias Gerenciales',
    label: 'Doctorado en Ciencias Gerenciales',
    group: 'Doctorados',
    badge: 'Doctorado',
  },
  {
    value: 'Maestría en Ciencias Jurídicas',
    label: 'Maestría en Ciencias Jurídicas',
    group: 'Maestrías',
    badge: 'Maestría',
  },
  {
    value: 'Maestría en Gerencia de Recursos Humanos',
    label: 'Maestría en Gerencia de Recursos Humanos',
    group: 'Maestrías',
    badge: 'Maestría',
  },
  {
    value: 'Maestría en Gerencia Ambiental',
    label: 'Maestría en Gerencia Ambiental',
    group: 'Maestrías',
    badge: 'Maestría',
  },
  {
    value: 'Todos los programas (Postgrado)',
    label: 'Gestión Transversal de Postgrado',
    group: 'Gestión Transversal',
    badge: 'Transversal',
  },
]

export const PLANIFICACION_SCOPE_OPTIONS = SCOPE_META.map((item) => ({
  value: item.value,
  label: item.label,
}))

export function buildPlanificacionScopeGroups(countByPrograma, unitLabel) {
  const buildGroup = (groupName, iconType) => ({
    label: groupName,
    iconType,
    items: SCOPE_META.filter((item) => item.group === groupName).map((item) => {
      const count = countByPrograma.get(item.value) ?? 0
      return {
        value: item.value,
        label: item.label,
        metricText: `${count} ${unitLabel}`,
      }
    }),
  })

  return [
    buildGroup('Doctorados', 'doctorado'),
    buildGroup('Maestrías', 'maestria'),
    buildGroup('Gestión Transversal', 'general'),
  ]
}

export function usePlanificacionProgramaScope() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramValue = searchParams.get('programa')

  const scopeMeta = useMemo(() => {
    if (!paramValue) return null
    return SCOPE_META.find((item) => item.value === paramValue) ?? null
  }, [paramValue])

  const seleccionarPrograma = useCallback(
    (value) => {
      const next = new URLSearchParams(searchParams)
      if (value) {
        next.set('programa', value)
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
    programaSeleccionado: scopeMeta?.value ?? null,
    programaLabel: scopeMeta?.label ?? '',
    programaBadge: scopeMeta?.badge ?? '',
    seleccionarPrograma,
    limpiarPrograma,
  }
}
