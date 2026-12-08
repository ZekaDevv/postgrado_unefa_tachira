import { useCallback, useMemo, useState } from 'react'
import { useSyncedSearchQuery } from '../../../hooks/useSyncedSearchQuery'
import { matchesSearchQuery } from '../../../utils/search'
import { CONDICIONES_ACADEMICAS } from '../constants/participantesConstants'
import {
  getAlertasParticipante,
  getPermanenciaResumen,
  getProgramaConfig,
} from '../utils/participantesSelectors'
import {
  getSituacionAcademicaEstado,
  hasAlertaSituacionAcademica,
} from '../utils/participantesSituacion'

const VALID_CONDICIONES = new Set(
  CONDICIONES_ACADEMICAS.filter((c) => c !== 'Aspirante'),
)

export function useTrayectoriaView(participantes, programaSeleccionado) {
  const {
    searchParams,
    setSearchParams,
    searchQuery,
    setSearchQuery,
    clearSearchDraft,
  } = useSyncedSearchQuery('buscar')
  const paramEstado = searchParams.get('estado') ?? ''
  const paramSituacion = searchParams.get('situacion') ?? ''

  const [cohorteFilter, setCohorteFilter] = useState('')

  const condicionFilter = VALID_CONDICIONES.has(paramEstado) ? paramEstado : ''
  const situacionFilter =
    paramSituacion === 'regular' || paramSituacion === 'alerta'
      ? paramSituacion
      : ''

  const setCondicionFilter = useCallback(
    (value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          next.delete('situacion')
          if (value && VALID_CONDICIONES.has(value)) {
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

  const cursantes = useMemo(
    () =>
      participantes.filter((item) => item.condicionAcademica !== 'Aspirante'),
    [participantes],
  )

  const countByPrograma = useMemo(() => {
    const map = new Map()
    for (const item of cursantes) {
      map.set(item.programa, (map.get(item.programa) ?? 0) + 1)
    }
    return map
  }, [cursantes])

  const programCursantes = useMemo(() => {
    if (!programaSeleccionado) return []
    return cursantes
      .filter((item) => item.programa === programaSeleccionado)
      .map((item) => ({
        ...item,
        _programaCfg: getProgramaConfig(item.programa),
        _permanencia: getPermanenciaResumen(item),
        _alertas: getAlertasParticipante(item),
      }))
  }, [cursantes, programaSeleccionado])

  const summary = useMemo(() => {
    const total = programCursantes.length
    const activos = programCursantes.filter(
      (p) =>
        p.condicionAcademica === 'Activo' ||
        p.condicionAcademica === 'Solo Trabajo/Tesis',
    ).length
    const soloTesis = programCursantes.filter(
      (p) => p.condicionAcademica === 'Solo Trabajo/Tesis',
    ).length
    const enRiesgo = programCursantes.filter((p) =>
      hasAlertaSituacionAcademica(p),
    ).length
    const idiomaAprobado = programCursantes.filter((p) =>
      String(p.trayectoria.idiomaInstrumental?.estado ?? '').startsWith(
        'Aprobado',
      ),
    ).length

    return { total, activos, soloTesis, enRiesgo, idiomaAprobado }
  }, [programCursantes])

  const filteredCursantes = useMemo(() => {
    return programCursantes.filter((item) => {
      if (cohorteFilter && item.cohorte !== cohorteFilter) return false
      if (condicionFilter && item.condicionAcademica !== condicionFilter) {
        return false
      }
      if (
        situacionFilter === 'regular' &&
        getSituacionAcademicaEstado(item) !== 'regular'
      ) {
        return false
      }
      if (
        situacionFilter === 'alerta' &&
        !hasAlertaSituacionAcademica(item)
      ) {
        return false
      }
      return matchesSearchQuery(searchQuery, item, [item.expediente])
    })
  }, [
    programCursantes,
    searchQuery,
    cohorteFilter,
    condicionFilter,
    situacionFilter,
  ])

  const hasActiveFilters = Boolean(
    searchQuery.trim() || cohorteFilter || condicionFilter || situacionFilter,
  )

  const resetFilters = useCallback(() => {
    clearSearchDraft()
    setCohorteFilter('')
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('estado')
        next.delete('situacion')
        next.delete('buscar')
        return next
      },
      { replace: true },
    )
  }, [clearSearchDraft, setCohorteFilter, setSearchParams])

  return {
    countByPrograma,
    programTotalCount: programCursantes.length,
    searchQuery,
    setSearchQuery,
    cohorteFilter,
    setCohorteFilter,
    condicionFilter,
    setCondicionFilter,
    situacionFilter,
    summary,
    filteredCursantes,
    hasActiveFilters,
    resetFilters,
  }
}
