import { useCallback, useMemo, useState } from 'react'
import { getNombreCompleto } from '../../../utils/personFormatters'
import { matchesSearchQuery } from '../../../utils/search'
import {
  FASES_INVESTIGACION,
  LINEAS_INVESTIGACION_POR_PROGRAMA,
} from '../constants/investigacionConstants'
import { filterExpedientesPorFase } from '../utils/investigacionSelectors'

export const ESTADOS_FASE_PROYECTOS =
  FASES_INVESTIGACION.find((f) => f.id === 'proyectos')?.estados ?? []

export function useProyectosLineasView(expedientes, programaSeleccionado) {
  const [searchQuery, setSearchQuery] = useState('')
  const [lineaFilter, setLineaFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')

  const expedientesFase = useMemo(
    () => filterExpedientesPorFase(expedientes, 'proyectos'),
    [expedientes],
  )

  const countByPrograma = useMemo(() => {
    const map = new Map()
    for (const item of expedientesFase) {
      map.set(item.programa, (map.get(item.programa) ?? 0) + 1)
    }
    return map
  }, [expedientesFase])

  const programExpedientes = useMemo(() => {
    if (!programaSeleccionado) return []
    return expedientesFase.filter((item) => item.programa === programaSeleccionado)
  }, [expedientesFase, programaSeleccionado])

  const lineasDisponibles = useMemo(() => {
    if (!programaSeleccionado) return []
    return LINEAS_INVESTIGACION_POR_PROGRAMA[programaSeleccionado] ?? []
  }, [programaSeleccionado])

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
    searchQuery.trim() || lineaFilter || estadoFilter,
  )

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setLineaFilter('')
    setEstadoFilter('')
  }, [])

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
