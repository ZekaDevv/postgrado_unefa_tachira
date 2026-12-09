import { useMemo, useState } from 'react'
import { normalizeSearchText } from '../../../utils/search'
import {
  computeCompromisosStats,
  getEffectiveCompromisoEstado,
  sortCompromisos,
} from '../utils/planificacionSelectors'

export function useCompromisosView(compromisos, programaSeleccionado) {
  const [searchQuery, setSearchQuery] = useState('')
  const [origenFilter, setOrigenFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')
  const [onlyPendientesOVencidos, setOnlyPendientesOVencidos] = useState(false)

  const countByPrograma = useMemo(() => {
    const map = new Map()
    for (const item of compromisos) {
      map.set(item.programa, (map.get(item.programa) ?? 0) + 1)
    }
    return map
  }, [compromisos])

  const programCompromisos = useMemo(() => {
    if (!programaSeleccionado) return []
    return compromisos.filter((item) => item.programa === programaSeleccionado)
  }, [compromisos, programaSeleccionado])

  const enriched = useMemo(() => {
    return sortCompromisos(programCompromisos).map((item) => ({
      ...item,
      _estadoEfectivo: getEffectiveCompromisoEstado(item),
    }))
  }, [programCompromisos])

  const summary = useMemo(
    () => computeCompromisosStats(programCompromisos),
    [programCompromisos],
  )

  const filteredCompromisos = useMemo(() => {
    const query = normalizeSearchText(searchQuery)

    return enriched.filter((item) => {
      if (
        onlyPendientesOVencidos &&
        item._estadoEfectivo !== 'Pendiente' &&
        item._estadoEfectivo !== 'Vencido' &&
        item._estadoEfectivo !== 'En Progreso'
      ) {
        return false
      }
      if (origenFilter && item.origen !== origenFilter) return false
      if (estadoFilter && item._estadoEfectivo !== estadoFilter) return false
      if (!query) return true

      return (
        normalizeSearchText(item.id).includes(query) ||
        normalizeSearchText(item.titulo).includes(query) ||
        normalizeSearchText(item.responsable).includes(query) ||
        normalizeSearchText(item.descripcion).includes(query) ||
        normalizeSearchText(item.evidencia).includes(query)
      )
    })
  }, [
    enriched,
    onlyPendientesOVencidos,
    searchQuery,
    origenFilter,
    estadoFilter,
  ])

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      origenFilter ||
      estadoFilter ||
      onlyPendientesOVencidos,
  )

  const resetFilters = () => {
    setSearchQuery('')
    setOrigenFilter('')
    setEstadoFilter('')
    setOnlyPendientesOVencidos(false)
  }

  return {
    countByPrograma,
    programTotalCount: programCompromisos.length,
    searchQuery,
    setSearchQuery,
    origenFilter,
    setOrigenFilter,
    estadoFilter,
    setEstadoFilter,
    onlyPendientesOVencidos,
    setOnlyPendientesOVencidos,
    summary,
    filteredCompromisos,
    hasActiveFilters,
    resetFilters,
  }
}
