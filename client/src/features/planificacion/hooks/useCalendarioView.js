import { useMemo, useState } from 'react'
import { normalizeSearchText } from '../../../utils/search'
import {
  computeCalendarioStats,
  getEffectiveActividadEstado,
  sortActividades,
} from '../utils/planificacionSelectors'

export function useCalendarioView(actividades, programaSeleccionado) {
  const [viewMode, setViewMode] = useState('agenda')
  const [searchQuery, setSearchQuery] = useState('')
  const [categoriaFilter, setCategoriaFilter] = useState('')
  const [periodoFilter, setPeriodoFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')

  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date()
    return { year: now.getFullYear(), month: now.getMonth() }
  })

  const countByPrograma = useMemo(() => {
    const map = new Map()
    for (const item of actividades) {
      map.set(item.programa, (map.get(item.programa) ?? 0) + 1)
    }
    return map
  }, [actividades])

  const programActividades = useMemo(() => {
    if (!programaSeleccionado) return []
    return actividades.filter((item) => item.programa === programaSeleccionado)
  }, [actividades, programaSeleccionado])

  const enriched = useMemo(() => {
    return sortActividades(programActividades).map((item) => ({
      ...item,
      _estadoEfectivo: getEffectiveActividadEstado(item),
    }))
  }, [programActividades])

  const summary = useMemo(
    () => computeCalendarioStats(programActividades),
    [programActividades],
  )

  const filteredActividades = useMemo(() => {
    const query = normalizeSearchText(searchQuery)

    return enriched.filter((item) => {
      if (categoriaFilter && item.categoria !== categoriaFilter) return false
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
  }, [enriched, searchQuery, categoriaFilter, periodoFilter, estadoFilter])

  const hasActiveFilters = Boolean(
    searchQuery.trim() || categoriaFilter || periodoFilter || estadoFilter,
  )

  const resetFilters = () => {
    setSearchQuery('')
    setCategoriaFilter('')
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
    countByPrograma,
    programTotalCount: programActividades.length,
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    categoriaFilter,
    setCategoriaFilter,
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
