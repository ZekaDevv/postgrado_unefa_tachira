import { useMemo, useState } from 'react'
import { normalizeSearchText } from '../../../utils/search'

export function useProgramasCatalogosView(programas, periodos, estadosProceso) {
  const [activeTab, setActiveTab] = useState('programas')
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

  const summary = useMemo(() => {
    const programasActivos = programas.filter((p) => p.estado === 'Activo').length
    const periodoActivo = periodos.find((p) => p.estado === 'Activo')?.codigo ?? '—'
    const totalEstadosConfig = estadosProceso.reduce(
      (acc, proc) => acc + proc.estados.length,
      0,
    )
    const coordinacionesVigentes = programas.filter(
      (p) => p.estado === 'Activo' && Boolean(p.coordinador),
    ).length

    return {
      totalProgramas: programas.length,
      programasActivos,
      totalPeriodos: periodos.length,
      periodoActivo,
      totalProcesos: estadosProceso.length,
      totalEstadosConfig,
      coordinacionesVigentes,
    }
  }, [programas, periodos, estadosProceso])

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
    searchQuery,
    setSearchQuery,
    nivelFilter,
    setNivelFilter,
    estadoFilter,
    setEstadoFilter,
    filteredProgramas,
    filteredPeriodos,
    summary,
    hasActiveFilters,
    resetFilters,
  }
}
