import { useCallback, useMemo, useState } from 'react'
import { useSyncedSearchQuery } from '../../../hooks/useSyncedSearchQuery'
import { matchesSearchQuery } from '../../../utils/search'
import { ESTADOS_ADMISION } from '../constants/participantesConstants'
import { getRecaudosAdmisionResumen } from '../utils/participantesSelectors'

const VALID_ESTADOS_ADMISION = new Set(ESTADOS_ADMISION)

const ESTADO_PRIORITY = {
  'Entrevista Programada': 1,
  'En Revisión': 2,
  Preinscrito: 3,
  Admitido: 4,
  'No Admitido': 5,
  Anulado: 6,
}

export function isEnProcesoAdmision(estado) {
  return (
    estado === 'Preinscrito' ||
    estado === 'En Revisión' ||
    estado === 'Entrevista Programada'
  )
}

export function useAdmisionView(participantes, programaSeleccionado) {
  const {
    searchParams,
    setSearchParams,
    searchQuery,
    setSearchQuery,
    clearSearchDraft,
  } = useSyncedSearchQuery('buscar')
  const paramEstado = searchParams.get('estado') ?? ''

  const estadoFilter = VALID_ESTADOS_ADMISION.has(paramEstado)
    ? paramEstado
    : ''
  const [origenFilter, setOrigenFilter] = useState('')
  const [onlyEnProceso, setOnlyEnProceso] = useState(false)
  const [onlyRecaudosIncompletos, setOnlyRecaudosIncompletos] = useState(false)

  const setEstadoFilter = useCallback(
    (value) => {
      if (value) {
        setOnlyEnProceso(false)
        setOnlyRecaudosIncompletos(false)
      }
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (value && VALID_ESTADOS_ADMISION.has(value)) {
            next.set('estado', value)
          } else {
            next.delete('estado')
          }
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const activeSummaryKey = onlyRecaudosIncompletos
    ? 'recaudosPendientes'
    : onlyEnProceso && !estadoFilter
      ? 'enProceso'
      : estadoFilter === 'Entrevista Programada'
        ? 'entrevistas'
        : estadoFilter === 'Admitido'
          ? 'admitidos'
          : null

  const toggleSummaryFilter = useCallback(
    (key) => {
      if (key === 'enProceso') {
        const nextActive = activeSummaryKey !== 'enProceso'
        setOnlyEnProceso(nextActive)
        setOnlyRecaudosIncompletos(false)
        setEstadoFilter('')
        return
      }
      if (key === 'entrevistas') {
        const nextActive = activeSummaryKey !== 'entrevistas'
        setOnlyEnProceso(false)
        setOnlyRecaudosIncompletos(false)
        setEstadoFilter(nextActive ? 'Entrevista Programada' : '')
        return
      }
      if (key === 'recaudosPendientes') {
        const nextActive = activeSummaryKey !== 'recaudosPendientes'
        setOnlyRecaudosIncompletos(nextActive)
        setOnlyEnProceso(false)
        setEstadoFilter('')
        return
      }
      if (key === 'admitidos') {
        const nextActive = activeSummaryKey !== 'admitidos'
        setOnlyEnProceso(false)
        setOnlyRecaudosIncompletos(false)
        setEstadoFilter(nextActive ? 'Admitido' : '')
      }
    },
    [activeSummaryKey, setEstadoFilter],
  )

  const countByPrograma = useMemo(() => {
    const map = new Map()
    for (const item of participantes) {
      map.set(item.programa, (map.get(item.programa) ?? 0) + 1)
    }
    return map
  }, [participantes])

  const programList = useMemo(() => {
    if (!programaSeleccionado) return []
    return participantes
      .filter((item) => item.programa === programaSeleccionado)
      .map((item) => ({
        ...item,
        _recaudos: getRecaudosAdmisionResumen(item),
      }))
      .sort((a, b) => {
        const rankA = ESTADO_PRIORITY[a.admision.estado] ?? 99
        const rankB = ESTADO_PRIORITY[b.admision.estado] ?? 99
        if (rankA !== rankB) return rankA - rankB
        return String(b.fechaPreinscripcion ?? '').localeCompare(
          String(a.fechaPreinscripcion ?? ''),
        )
      })
  }, [participantes, programaSeleccionado])

  const summary = useMemo(() => {
    const total = programList.length
    const enProceso = programList.filter((item) =>
      isEnProcesoAdmision(item.admision.estado),
    )
    const entrevistas = programList.filter(
      (item) => item.admision.estado === 'Entrevista Programada',
    ).length
    const recaudosPendientes = enProceso.filter(
      (item) => !item._recaudos.isComplete,
    ).length
    const admitidos = programList.filter(
      (item) => item.admision.estado === 'Admitido',
    ).length

    return {
      total,
      enProceso: enProceso.length,
      entrevistas,
      recaudosPendientes,
      admitidos,
    }
  }, [programList])

  const filteredList = useMemo(() => {
    return programList.filter((item) => {
      if (onlyEnProceso && !isEnProcesoAdmision(item.admision.estado)) {
        return false
      }
      if (
        onlyRecaudosIncompletos &&
        (!isEnProcesoAdmision(item.admision.estado) || item._recaudos.isComplete)
      ) {
        return false
      }
      if (estadoFilter && item.admision.estado !== estadoFilter) return false
      if (origenFilter && item.origenTitulo !== origenFilter) return false

      return matchesSearchQuery(searchQuery, item, [
        item.expediente,
        item.universidadOrigen,
        item.tituloPregrado,
      ])
    })
  }, [
    programList,
    onlyEnProceso,
    onlyRecaudosIncompletos,
    estadoFilter,
    origenFilter,
    searchQuery,
  ])

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      estadoFilter ||
      origenFilter ||
      onlyEnProceso ||
      onlyRecaudosIncompletos,
  )

  const resetFilters = useCallback(() => {
    clearSearchDraft()
    setOrigenFilter('')
    setOnlyEnProceso(false)
    setOnlyRecaudosIncompletos(false)
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('estado')
        next.delete('buscar')
        return next
      },
      { replace: true },
    )
  }, [clearSearchDraft, setSearchParams])

  return {
    countByPrograma,
    programList,
    programTotalCount: programList.length,
    searchQuery,
    setSearchQuery,
    estadoFilter,
    setEstadoFilter,
    origenFilter,
    setOrigenFilter,
    onlyEnProceso,
    setOnlyEnProceso,
    activeSummaryKey,
    toggleSummaryFilter,
    summary,
    filteredList,
    hasActiveFilters,
    resetFilters,
  }
}
