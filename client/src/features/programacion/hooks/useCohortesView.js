import { useCallback, useMemo, useState } from 'react'
import {
  filterCohortesPeriodo,
  groupCohortesByPrograma,
} from '../utils/programacionFilters'

export function useCohortesView({ cohortesPeriodo, programas }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [terminoFilter, setTerminoFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')
  const [coberturaFilter, setCoberturaFilter] = useState('')

  const filteredCohortes = useMemo(
    () =>
      filterCohortesPeriodo(cohortesPeriodo, {
        searchQuery,
        programaFilter,
        terminoFilter,
        estadoFilter,
        coberturaFilter,
      }),
    [
      cohortesPeriodo,
      searchQuery,
      programaFilter,
      terminoFilter,
      estadoFilter,
      coberturaFilter,
    ],
  )

  const hasDetailFilters = Boolean(
    searchQuery.trim() || terminoFilter || estadoFilter || coberturaFilter,
  )

  const cohortesPorPrograma = useMemo(
    () =>
      groupCohortesByPrograma(filteredCohortes, programas, {
        programaFilter,
        hideEmpty: hasDetailFilters,
      }),
    [filteredCohortes, programas, programaFilter, hasDetailFilters],
  )

  const hasActiveFilters = Boolean(programaFilter || hasDetailFilters)

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setProgramaFilter('')
    setTerminoFilter('')
    setEstadoFilter('')
    setCoberturaFilter('')
  }, [])

  return {
    searchQuery,
    setSearchQuery,
    programaFilter,
    setProgramaFilter,
    terminoFilter,
    setTerminoFilter,
    estadoFilter,
    setEstadoFilter,
    coberturaFilter,
    setCoberturaFilter,
    filteredCohortes,
    cohortesPorPrograma,
    hasActiveFilters,
    resetFilters,
  }
}
