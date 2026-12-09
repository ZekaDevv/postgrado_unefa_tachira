import { useCallback, useMemo } from 'react'
import { useSyncedSearchQuery } from '../../../hooks/useSyncedSearchQuery'
import { getNombreCompleto } from '../../../utils/personFormatters'
import { matchesSearchQuery } from '../../../utils/search'
import {
  FASES_INVESTIGACION,
  LINEAS_INVESTIGACION_POR_PROGRAMA,
} from '../constants/investigacionConstants'
import { filterExpedientesPorFase } from '../utils/investigacionSelectors'

export const ESTADOS_FASE_PROYECTOS =
  FASES_INVESTIGACION.find((f) => f.id === 'proyectos')?.estados ?? []

const VALID_ESTADOS_PROYECTO = new Set(ESTADOS_FASE_PROYECTOS)

export function useProyectosLineasView(expedientes, programaSeleccionado) {
  const {
    searchParams,
    setSearchParams,
    searchQuery,
    setSearchQuery,
    clearSearchDraft,
  } = useSyncedSearchQuery('buscar')
  const paramEtapa = searchParams.get('etapa') ?? ''
  const paramAlcance = searchParams.get('alcance') ?? ''
  const paramLinea = searchParams.get('linea') ?? ''

  const alcanceTodos = paramAlcance === 'todos'
  const estadoFilter = VALID_ESTADOS_PROYECTO.has(paramEtapa) ? paramEtapa : ''

  const lineasDisponibles = useMemo(() => {
    if (!programaSeleccionado) return []
    return LINEAS_INVESTIGACION_POR_PROGRAMA[programaSeleccionado] ?? []
  }, [programaSeleccionado])

  const lineaFilter = lineasDisponibles.includes(paramLinea) ? paramLinea : ''

  const setEstadoFilter = useCallback(
    (value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (value) {
            next.set('etapa', value)
          } else if (next.get('etapa') !== 'Proyecto') {
            next.delete('etapa')
          }
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const setLineaFilter = useCallback(
    (value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (value) {
            next.set('linea', value)
          } else {
            next.delete('linea')
          }
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const expedientesFase = useMemo(
    () =>
      alcanceTodos
        ? expedientes
        : filterExpedientesPorFase(expedientes, 'proyectos'),
    [expedientes, alcanceTodos],
  )

  const countByPrograma = useMemo(() => {
    const map = new Map()
    for (const item of filterExpedientesPorFase(expedientes, 'proyectos')) {
      map.set(item.programa, (map.get(item.programa) ?? 0) + 1)
    }
    return map
  }, [expedientes])

  const programExpedientes = useMemo(() => {
    if (!programaSeleccionado) return []
    return expedientesFase.filter((item) => item.programa === programaSeleccionado)
  }, [expedientesFase, programaSeleccionado])

  const summary = useMemo(() => {
    let enComite = 0
    let enDesarrollo = 0
    let consignados = 0

    for (const item of programExpedientes) {
      if (item.estado === 'Propuesta en Comité') enComite += 1
      if (
        item.estado === 'Tema Aprobado' ||
        item.estado === 'Proyecto en Desarrollo'
      ) {
        enDesarrollo += 1
      }
      if (item.estado === 'Proyecto Consignado') consignados += 1
    }

    return {
      total: programExpedientes.length,
      enComite,
      enDesarrollo,
      consignados,
    }
  }, [programExpedientes])

  const filteredList = useMemo(() => {
    return programExpedientes.filter((item) => {
      if (lineaFilter && item.lineaInvestigacion !== lineaFilter) return false
      if (estadoFilter && item.estado !== estadoFilter) return false

      return matchesSearchQuery(searchQuery, item.participante, [
        item.codigo,
        item.titulo,
        item.lineaInvestigacion,
        item.programa,
        getNombreCompleto(item.tutor),
      ])
    })
  }, [programExpedientes, searchQuery, lineaFilter, estadoFilter])

  const hasActiveFilters = Boolean(
    searchQuery.trim() || lineaFilter || estadoFilter || alcanceTodos,
  )

  const resetFilters = useCallback(() => {
    clearSearchDraft()
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('etapa')
        next.delete('alcance')
        next.delete('linea')
        next.delete('buscar')
        return next
      },
      { replace: true },
    )
  }, [clearSearchDraft, setSearchParams])

  return {
    countByPrograma,
    programExpedientes,
    searchQuery,
    setSearchQuery,
    lineaFilter,
    setLineaFilter,
    estadoFilter,
    setEstadoFilter,
    lineasDisponibles,
    summary,
    filteredList,
    hasActiveFilters,
    resetFilters,
  }
}
