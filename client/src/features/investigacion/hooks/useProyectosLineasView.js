import { useCallback, useMemo, useState } from 'react'
import { getNombreCompleto } from '../../../utils/personFormatters'
import { matchesSearchQuery } from '../../../utils/search'
import {
  FASES_INVESTIGACION,
  LINEAS_INVESTIGACION_POR_PROGRAMA,
  PROGRAMAS_INVESTIGACION,
} from '../constants/investigacionConstants'
import { filterExpedientesPorFase } from '../utils/investigacionSelectors'

export const ESTADOS_FASE_PROYECTOS =
  FASES_INVESTIGACION.find((f) => f.id === 'proyectos')?.estados ?? []

const TODAS_LAS_LINEAS = PROGRAMAS_INVESTIGACION.flatMap(
  (p) => p.lineasInvestigacion,
)

export function useProyectosLineasView(expedientes) {
  const [searchQuery, setSearchQuery] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [lineaFilter, setLineaFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')

  const expedientesFase = useMemo(
    () => filterExpedientesPorFase(expedientes, 'proyectos'),
    [expedientes],
  )

  const lineasDisponibles = useMemo(() => {
    if (!programaFilter) return TODAS_LAS_LINEAS
    return LINEAS_INVESTIGACION_POR_PROGRAMA[programaFilter] ?? []
  }, [programaFilter])

  const handleProgramaChange = useCallback((nextPrograma) => {
    setProgramaFilter(nextPrograma)
    if (!nextPrograma) return
    const validas = LINEAS_INVESTIGACION_POR_PROGRAMA[nextPrograma] ?? []
    setLineaFilter((prev) => (validas.includes(prev) ? prev : ''))
  }, [])

  const summary = useMemo(() => {
    let enComite = 0
    let enDesarrollo = 0
    let consignados = 0

    for (const item of expedientesFase) {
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
      total: expedientesFase.length,
      enComite,
      enDesarrollo,
      consignados,
    }
  }, [expedientesFase])

  const filteredList = useMemo(() => {
    return expedientesFase.filter((item) => {
      if (programaFilter && item.programa !== programaFilter) return false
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
  }, [expedientesFase, searchQuery, programaFilter, lineaFilter, estadoFilter])

  const hasActiveFilters = Boolean(
    searchQuery.trim() || programaFilter || lineaFilter || estadoFilter,
  )

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setProgramaFilter('')
    setLineaFilter('')
    setEstadoFilter('')
  }, [])

  return {
    searchQuery,
    setSearchQuery,
    programaFilter,
    setProgramaFilter: handleProgramaChange,
    lineaFilter,
    setLineaFilter,
    estadoFilter,
    setEstadoFilter,
    lineasDisponibles,
    summary,
    expedientesFase,
    filteredList,
    hasActiveFilters,
    resetFilters,
  }
}
