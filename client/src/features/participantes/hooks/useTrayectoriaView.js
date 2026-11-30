import { useCallback, useMemo, useState } from 'react'
import { matchesSearchQuery } from '../../../utils/search'
import { REGLAS_NORMATIVAS } from '../constants/participantesConstants'
import {
  getAlertasParticipante,
  getPermanenciaResumen,
  getProgramaConfig,
} from '../utils/participantesSelectors'

export function useTrayectoriaView(participantes) {
  const [searchQuery, setSearchQuery] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [cohorteFilter, setCohorteFilter] = useState('')
  const [condicionFilter, setCondicionFilter] = useState('')
  const [onlyAlerts, setOnlyAlerts] = useState(false)

  const cursantes = useMemo(
    () =>
      participantes.filter((item) => item.condicionAcademica !== 'Aspirante'),
    [participantes],
  )

  const enrichedCursantes = useMemo(
    () =>
      cursantes.map((item) => ({
        ...item,
        _programaCfg: getProgramaConfig(item.programa),
        _permanencia: getPermanenciaResumen(item),
        _alertas: getAlertasParticipante(item),
      })),
    [cursantes],
  )

  const summary = useMemo(() => {
    const total = enrichedCursantes.length
    const activos = enrichedCursantes.filter(
      (p) =>
        p.condicionAcademica === 'Activo' ||
        p.condicionAcademica === 'Solo Trabajo/Tesis',
    ).length
    const soloTesis = enrichedCursantes.filter(
      (p) => p.condicionAcademica === 'Solo Trabajo/Tesis',
    ).length
    const enRiesgo = enrichedCursantes.filter(
      (p) =>
        p.condicionAcademica === 'En Riesgo' ||
        p.condicionAcademica === 'Suspendido' ||
        (p.condicionAcademica !== 'Egresado' &&
          p.trayectoria.indiceAcademico > 0 &&
          p.trayectoria.indiceAcademico <
            REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA),
    ).length
    const conAlertas = enrichedCursantes.filter(
      (p) => p._alertas.length > 0,
    ).length

    return { total, activos, soloTesis, enRiesgo, conAlertas }
  }, [enrichedCursantes])

  const filteredCursantes = useMemo(() => {
    return enrichedCursantes.filter((item) => {
      if (programaFilter && item.programa !== programaFilter) return false
      if (cohorteFilter && item.cohorte !== cohorteFilter) return false
      if (condicionFilter && item.condicionAcademica !== condicionFilter) {
        return false
      }
      if (onlyAlerts && item._alertas.length === 0) return false

      return matchesSearchQuery(searchQuery, item, [item.expediente])
    })
  }, [
    enrichedCursantes,
    searchQuery,
    programaFilter,
    cohorteFilter,
    condicionFilter,
    onlyAlerts,
  ])

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      programaFilter ||
      cohorteFilter ||
      condicionFilter ||
      onlyAlerts,
  )

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setProgramaFilter('')
    setCohorteFilter('')
    setCondicionFilter('')
    setOnlyAlerts(false)
  }, [])

  return {
    cursantes,
    searchQuery,
    setSearchQuery,
    programaFilter,
    setProgramaFilter,
    cohorteFilter,
    setCohorteFilter,
    condicionFilter,
    setCondicionFilter,
    onlyAlerts,
    setOnlyAlerts,
    summary,
    filteredCursantes,
    hasActiveFilters,
    resetFilters,
  }
}
