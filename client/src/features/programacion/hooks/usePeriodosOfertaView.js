import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useParticipantes } from '../../participantes/hooks/useParticipantes'
import { filterSeccionesOferta } from '../utils/programacionFilters'
import {
  buildProgramaOfertaResumen,
  enrichCohortesConInscritos,
  enrichSeccionesPeriodo,
  sortPeriodosCronologicamente,
} from '../utils/programacionSelectors'

export function usePeriodosOfertaView({
  periodos,
  cohortes,
  secciones,
  docentesById,
  programas,
}) {
  const { participantes } = useParticipantes()

  const sortedPeriodos = useMemo(
    () => sortPeriodosCronologicamente(periodos),
    [periodos],
  )

  const [selectedPeriodoId, setSelectedPeriodoId] = useState(() => {
    const active = sortedPeriodos.find((p) => p.esActivo)
    return active?.id ?? sortedPeriodos[0]?.id ?? ''
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const paramPrograma = searchParams.get('programa')

  const [activeTab, setActiveTab] = useState('oferta')

  const [searchQuery, setSearchQuery] = useState('')
  const [cohorteFilter, setCohorteFilter] = useState('')
  const [terminoFilter, setTerminoFilter] = useState('')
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

  const selectedPrograma = useMemo(() => {
    if (!paramPrograma) return null
    return (
      programas.find(
        (p) => p.nombre === paramPrograma || p.id === paramPrograma,
      ) ?? null
    )
  }, [programas, paramPrograma])

  const selectedProgramaId = selectedPrograma?.id ?? ''

  const cohortesPeriodoRaw = useMemo(
    () => cohortes.filter((c) => c.periodoId === activePeriodoId),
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
    const conSecciones = cohortesPeriodoRaw.map((coh) => ({
      ...coh,
      _seccionesCount: counts[coh.id] ?? 0,
    }))
    return enrichCohortesConInscritos(conSecciones, participantes)
  }, [cohortesPeriodoRaw, seccionesPeriodoRaw, participantes])

  const seccionesPeriodo = useMemo(
    () => enrichSeccionesPeriodo(seccionesPeriodoRaw, docentesById),
    [seccionesPeriodoRaw, docentesById],
  )

  const programasResumenCards = useMemo(
    () =>
      buildProgramaOfertaResumen(programas, cohortesPeriodo, seccionesPeriodo),
    [programas, cohortesPeriodo, seccionesPeriodo],
  )

  const cohortesPrograma = useMemo(
    () =>
      selectedProgramaId
        ? cohortesPeriodo
            .filter((c) => c.programaId === selectedProgramaId)
            .sort((a, b) =>
              String(b.codigoCohorte).localeCompare(String(a.codigoCohorte)),
            )
        : [],
    [cohortesPeriodo, selectedProgramaId],
  )

  const seccionesPrograma = useMemo(
    () =>
      selectedProgramaId
        ? seccionesPeriodo.filter((s) => s.programaId === selectedProgramaId)
        : [],
    [seccionesPeriodo, selectedProgramaId],
  )

  const filteredSecciones = useMemo(
    () =>
      filterSeccionesOferta(seccionesPrograma, {
        searchQuery,
        programaFilter: selectedProgramaId,
        cohorteFilter,
        terminoFilter,
        estadoFilter,
        onlyAlertas,
      }),
    [
      seccionesPrograma,
      searchQuery,
      selectedProgramaId,
      cohorteFilter,
      terminoFilter,
      estadoFilter,
      onlyAlertas,
    ],
  )

  const alertasProgramaCount = useMemo(
    () => seccionesPrograma.filter((s) => s._hasAlertas).length,
    [seccionesPrograma],
  )

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      cohorteFilter ||
      terminoFilter ||
      estadoFilter ||
      onlyAlertas,
  )

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setCohorteFilter('')
    setTerminoFilter('')
    setEstadoFilter('')
    setOnlyAlertas(false)
  }, [])

  const handleSelectPeriodo = useCallback(
    (nextPeriodoId) => {
      setSelectedPeriodoId(nextPeriodoId)
      resetFilters()
    },
    [resetFilters],
  )

  const handleSelectPrograma = useCallback(
    (programaId) => {
      const match = programas.find(
        (p) => p.id === programaId || p.nombre === programaId,
      )
      const next = new URLSearchParams(searchParams)
      if (match) {
        next.set('programa', match.nombre)
      } else {
        next.delete('programa')
      }
      setSearchParams(next, { replace: true })
      setActiveTab('oferta')
      resetFilters()
    },
    [programas, searchParams, setSearchParams, resetFilters],
  )

  const handleClearPrograma = useCallback(() => {
    const next = new URLSearchParams(searchParams)
    next.delete('programa')
    setSearchParams(next, { replace: true })
    resetFilters()
  }, [searchParams, setSearchParams, resetFilters])

  return {
    sortedPeriodos,
    selectedPeriodo,
    handleSelectPeriodo,
    selectedProgramaId,
    selectedPrograma,
    handleSelectPrograma,
    handleClearPrograma,
    programasResumenCards,
    activeTab,
    setActiveTab,
    cohortesPeriodo,
    cohortesPrograma,
    seccionesPeriodo,
    seccionesPrograma,
    filteredSecciones,
    alertasProgramaCount,
    ofertaFilters: {
      searchQuery,
      cohorteFilter,
      terminoFilter,
      estadoFilter,
      onlyAlertas,
    },
    ofertaSetters: {
      setSearchQuery,
      setCohorteFilter,
      setTerminoFilter,
      setEstadoFilter,
      setOnlyAlertas,
    },
    hasActiveFilters,
    resetFilters,
  }
}
