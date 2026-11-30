import { useCallback, useMemo, useState } from 'react'
import { matchesSearchQuery } from '../../../utils/search'
import { getRecaudosAdmisionResumen } from '../utils/participantesSelectors'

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

export function useAdmisionView(participantes) {
  const [searchQuery, setSearchQuery] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')
  const [origenFilter, setOrigenFilter] = useState('')
  const [onlyEnProceso, setOnlyEnProceso] = useState(false)

  const enrichedList = useMemo(() => {
    return participantes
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
  }, [participantes])

  const summary = useMemo(() => {
    const total = enrichedList.length
    const enProceso = enrichedList.filter((item) =>
      isEnProcesoAdmision(item.admision.estado),
    )
    const entrevistas = enrichedList.filter(
      (item) => item.admision.estado === 'Entrevista Programada',
    ).length
    const recaudosPendientes = enProceso.filter(
      (item) => !item._recaudos.isComplete,
    ).length
    const admitidos = enrichedList.filter(
      (item) => item.admision.estado === 'Admitido',
    ).length

    return {
      total,
      enProceso: enProceso.length,
      entrevistas,
      recaudosPendientes,
      admitidos,
    }
  }, [enrichedList])

  const filteredList = useMemo(() => {
    return enrichedList.filter((item) => {
      if (onlyEnProceso && !isEnProcesoAdmision(item.admision.estado)) {
        return false
      }
      if (programaFilter && item.programa !== programaFilter) return false
      if (estadoFilter && item.admision.estado !== estadoFilter) return false
      if (origenFilter && item.origenTitulo !== origenFilter) return false

      return matchesSearchQuery(searchQuery, item, [
        item.expediente,
        item.universidadOrigen,
        item.tituloPregrado,
      ])
    })
  }, [
    enrichedList,
    onlyEnProceso,
    programaFilter,
    estadoFilter,
    origenFilter,
    searchQuery,
  ])

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      programaFilter ||
      estadoFilter ||
      origenFilter ||
      onlyEnProceso,
  )

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setProgramaFilter('')
    setEstadoFilter('')
    setOrigenFilter('')
    setOnlyEnProceso(false)
  }, [])

  return {
    searchQuery,
    setSearchQuery,
    programaFilter,
    setProgramaFilter,
    estadoFilter,
    setEstadoFilter,
    origenFilter,
    setOrigenFilter,
    onlyEnProceso,
    setOnlyEnProceso,
    summary,
    filteredList,
    hasActiveFilters,
    resetFilters,
  }
}
