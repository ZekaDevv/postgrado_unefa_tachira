import { useMemo, useState } from 'react'
import { normalizeSearchText } from '../../../utils/search'
import {
  computeCalendarioStats,
  getEffectiveActividadEstado,
  sortActividades,
} from '../utils/planificacionSelectors'

export function useCalendarioView(actividades) {
  const [viewMode, setViewMode] = useState('agenda')
  const [searchQuery, setSearchQuery] = useState('')
  const [categoriaFilter, setCategoriaFilter] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [periodoFilter, setPeriodoFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')

  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date()
    return { year: now.getFullYear(), month: now.getMonth() }
  })

  const enriched = useMemo(() => {
    return sortActividades(actividades).map((item) => ({
      ...item,
      _estadoEfectivo: getEffectiveActividadEstado(item),
    }))
  }, [actividades])

  const summary = useMemo(
    () => computeCalendarioStats(actividades),
    [actividades],
  )

  const filteredActividades = useMemo(() => {
    const query = normalizeSearchText(searchQuery)

    return enriched.filter((item) => {
      if (categoriaFilter && item.categoria !== categoriaFilter) return false
      if (programaFilter && item.programa !== programaFilter) return false
      if (periodoFilter && item.periodo !== periodoFilter) return false
      if (estadoFilter && item._estadoEfectivo !== estadoFilter) return false
      if (!query) return true

      return (
        normalizeSearchText(item.id).includes(query) ||
        normalizeSearchText(item.titulo).includes(query) ||
        normalizeSearchText(item.responsable).includes(query) ||
        normalizeSearchText(item.lugar).includes(query) ||
        normalizeSearchText(item.descripcion).includes(query)
      )
    })
  }, [
    enriched,
    searchQuery,
    categoriaFilter,
    programaFilter,
    periodoFilter,
    estadoFilter,
  ])

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      categoriaFilter ||
      programaFilter ||
      periodoFilter ||
      estadoFilter,
  )

  const resetFilters = () => {
    setSearchQuery('')
    setCategoriaFilter('')
    setProgramaFilter('')
    setPeriodoFilter('')
    setEstadoFilter('')
  }

  const goPrevMonth = () => {
    setCurrentMonth((prev) =>
      prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 },
    )
  }

  const goNextMonth = () => {
    setCurrentMonth((prev) =>
      prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 },
    )
  }

  const goCurrentMonth = () => {
    const now = new Date()
    setCurrentMonth({ year: now.getFullYear(), month: now.getMonth() })
  }

  return {
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    categoriaFilter,
    setCategoriaFilter,
    programaFilter,
    setProgramaFilter,
    periodoFilter,
    setPeriodoFilter,
    estadoFilter,
    setEstadoFilter,
    currentMonth,
    goPrevMonth,
    goNextMonth,
    goCurrentMonth,
    summary,
    filteredActividades,
    hasActiveFilters,
    resetFilters,
  }
}
