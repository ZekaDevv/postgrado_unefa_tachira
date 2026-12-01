import { useMemo, useState } from 'react'
import { normalizeSearchText } from '../../../utils/search'
import {
  computeCompromisosStats,
  getEffectiveCompromisoEstado,
  sortCompromisos,
} from '../utils/planificacionSelectors'

export function useCompromisosView(compromisos) {
  const [searchQuery, setSearchQuery] = useState('')
  const [origenFilter, setOrigenFilter] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')
  const [onlyPendientesOVencidos, setOnlyPendientesOVencidos] = useState(false)

  const enriched = useMemo(() => {
    return sortCompromisos(compromisos).map((item) => ({
      ...item,
      _estadoEfectivo: getEffectiveCompromisoEstado(item),
    }))
  }, [compromisos])

  const summary = useMemo(
    () => computeCompromisosStats(compromisos),
    [compromisos],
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
      if (programaFilter && item.programa !== programaFilter) return false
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
    programaFilter,
    estadoFilter,
  ])

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      origenFilter ||
      programaFilter ||
      estadoFilter ||
      onlyPendientesOVencidos,
  )

  const resetFilters = () => {
    setSearchQuery('')
    setOrigenFilter('')
    setProgramaFilter('')
    setEstadoFilter('')
    setOnlyPendientesOVencidos(false)
  }

  return {
    searchQuery,
    setSearchQuery,
    origenFilter,
    setOrigenFilter,
    programaFilter,
    setProgramaFilter,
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
