import { useMemo, useState } from 'react'
import { normalizeSearchText } from '../../../utils/search'

export function useProgramasCatalogosView(programas, periodos) {
  const [activeTab, setActiveTab] = useState('programas')
  const [activeCatalogo, setActiveCatalogo] = useState('periodos')
  const [searchQuery, setSearchQuery] = useState('')
  const [nivelFilter, setNivelFilter] = useState('TODOS')
  const [estadoFilter, setEstadoFilter] = useState('TODOS')

  const filteredProgramas = useMemo(() => {
    const query = normalizeSearchText(searchQuery)
    return programas.filter((item) => {
      if (nivelFilter !== 'TODOS' && item.nivel !== nivelFilter) return false
      if (estadoFilter !== 'TODOS' && item.estado !== estadoFilter) return false
      if (!query) return true
      return (
        normalizeSearchText(item.codigo).includes(query) ||
        normalizeSearchText(item.nombre).includes(query) ||
        normalizeSearchText(item.coordinador).includes(query) ||
        normalizeSearchText(item.versionPlan).includes(query)
      )
    })
  }, [programas, searchQuery, nivelFilter, estadoFilter])

  const filteredPeriodos = useMemo(() => {
    const query = normalizeSearchText(searchQuery)
    return periodos.filter((item) => {
      if (!query) return true
      return (
        normalizeSearchText(item.codigo).includes(query) ||
        normalizeSearchText(item.nombre).includes(query) ||
        normalizeSearchText(item.cohorte).includes(query) ||
        normalizeSearchText(item.estado).includes(query)
      )
    })
  }, [periodos, searchQuery])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    nivelFilter !== 'TODOS' ||
    estadoFilter !== 'TODOS'

  const resetFilters = () => {
    setSearchQuery('')
    setNivelFilter('TODOS')
    setEstadoFilter('TODOS')
  }

  return {
    activeTab,
    setActiveTab,
    activeCatalogo,
    setActiveCatalogo,
    searchQuery,
    setSearchQuery,
    nivelFilter,
    setNivelFilter,
    estadoFilter,
    setEstadoFilter,
    filteredProgramas,
    filteredPeriodos,
    hasActiveFilters,
    resetFilters,
  }
}
