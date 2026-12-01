import { useCallback, useMemo, useState } from 'react'
import {
  collectAulasFilterOptions,
  filterSeccionesOferta,
  groupSeccionesByCohorte,
} from '../utils/programacionFilters'
import {
  computePeriodoKpis,
  enrichSeccionesPeriodo,
  sortPeriodosCronologicamente,
} from '../utils/programacionSelectors'
import { useCohortesView } from './useCohortesView'

export function usePeriodosOfertaView({
  periodos,
  cohortes,
  secciones,
  docentesById,
  programas,
}) {
  const sortedPeriodos = useMemo(
    () => sortPeriodosCronologicamente(periodos),
    [periodos],
  )

  const [selectedPeriodoId, setSelectedPeriodoId] = useState(() => {
    const active = sortedPeriodos.find((p) => p.esActivo)
    return active?.id ?? sortedPeriodos[0]?.id ?? ''
  })

  const [activeTab, setActiveTab] = useState('oferta')
  const [ofertaViewMode, setOfertaViewMode] = useState('tabla')

  const [searchQuery, setSearchQuery] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [cohorteFilter, setCohorteFilter] = useState('')
  const [terminoFilter, setTerminoFilter] = useState('')
  const [aulaFilter, setAulaFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')
  const [onlyAlertas, setOnlyAlertas] = useState(false)

  const selectedPeriodo = useMemo(
    () =>
      sortedPeriodos.find((p) => p.id === selectedPeriodoId) ??
      sortedPeriodos.find((p) => p.esActivo) ??
      sortedPeriodos[0] ??
      null,
    [sortedPeriodos, selectedPeriodoId],
  )

  const activePeriodoId = selectedPeriodo?.id ?? ''

  const handleSelectPeriodo = useCallback((nextPeriodoId) => {
    setSelectedPeriodoId(nextPeriodoId)
    setCohorteFilter('')
  }, [])

  const cohortesPeriodoRaw = useMemo(
    () =>
      cohortes
        .filter((c) => c.periodoId === activePeriodoId)
        .sort((a, b) => a.programaNombre.localeCompare(b.programaNombre, 'es')),
    [cohortes, activePeriodoId],
  )

  const seccionesPeriodoRaw = useMemo(
    () => secciones.filter((s) => s.periodoId === activePeriodoId),
    [secciones, activePeriodoId],
  )

  const cohortesPeriodo = useMemo(() => {
    const counts = {}
    seccionesPeriodoRaw.forEach((sec) => {
      if (sec.estado === 'Suspendida') return
      counts[sec.cohorteId] = (counts[sec.cohorteId] ?? 0) + 1
    })
    return cohortesPeriodoRaw.map((coh) => ({
      ...coh,
      _seccionesCount: counts[coh.id] ?? 0,
    }))
  }, [cohortesPeriodoRaw, seccionesPeriodoRaw])

  const cohortesView = useCohortesView({ cohortesPeriodo, programas })

  const cohortesDisponiblesParaFiltro = useMemo(
    () =>
      cohortesPeriodo.filter((coh) =>
        programaFilter ? coh.programaId === programaFilter : true,
      ),
    [cohortesPeriodo, programaFilter],
  )

  const handleProgramaFilterChange = useCallback(
    (nextPrograma) => {
      setProgramaFilter(nextPrograma)
      if (nextPrograma && cohorteFilter) {
        const match = cohortesPeriodo.find((c) => c.id === cohorteFilter)
        if (match && match.programaId !== nextPrograma) {
          setCohorteFilter('')
        }
      }
    },
    [cohorteFilter, cohortesPeriodo],
  )

  const seccionesPeriodo = useMemo(
    () => enrichSeccionesPeriodo(seccionesPeriodoRaw, docentesById),
    [seccionesPeriodoRaw, docentesById],
  )

  const aulasFilterOptions = useMemo(
    () => collectAulasFilterOptions(seccionesPeriodo),
    [seccionesPeriodo],
  )

  const filteredSecciones = useMemo(
    () =>
      filterSeccionesOferta(seccionesPeriodo, {
        searchQuery,
        programaFilter,
        cohorteFilter,
        terminoFilter,
        aulaFilter,
        estadoFilter,
        onlyAlertas,
      }),
    [
      seccionesPeriodo,
      searchQuery,
      programaFilter,
      cohorteFilter,
      terminoFilter,
      aulaFilter,
      estadoFilter,
      onlyAlertas,
    ],
  )

  const ofertaAgrupada = useMemo(
    () => groupSeccionesByCohorte(filteredSecciones, cohortesPeriodo),
    [filteredSecciones, cohortesPeriodo],
  )

  const kpis = useMemo(
    () => computePeriodoKpis(cohortesPeriodo, seccionesPeriodo),
    [cohortesPeriodo, seccionesPeriodo],
  )

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      programaFilter ||
      cohorteFilter ||
      terminoFilter ||
      aulaFilter ||
      estadoFilter ||
      onlyAlertas,
  )

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setProgramaFilter('')
    setCohorteFilter('')
    setTerminoFilter('')
    setAulaFilter('')
    setEstadoFilter('')
    setOnlyAlertas(false)
  }, [])

  const verOfertaDeCohorte = useCallback(
    (cohorteId) => {
      resetFilters()
      setCohorteFilter(cohorteId)
      setActiveTab('oferta')
    },
    [resetFilters],
  )

  return {
    sortedPeriodos,
    selectedPeriodo,
    handleSelectPeriodo,
    activeTab,
    setActiveTab,
    ofertaViewMode,
    setOfertaViewMode,
    cohortesPeriodo,
    cohortesDisponiblesParaFiltro,
    seccionesPeriodo,
    filteredSecciones,
    ofertaAgrupada,
    aulasFilterOptions,
    kpis,
    ofertaFilters: {
      searchQuery,
      programaFilter,
      cohorteFilter,
      terminoFilter,
      aulaFilter,
      estadoFilter,
      onlyAlertas,
    },
    ofertaSetters: {
      setSearchQuery,
      handleProgramaFilterChange,
      setCohorteFilter,
      setTerminoFilter,
      setAulaFilter,
      setEstadoFilter,
      setOnlyAlertas,
    },
    hasActiveFilters,
    resetFilters,
    cohortesView,
    verOfertaDeCohorte,
  }
}
