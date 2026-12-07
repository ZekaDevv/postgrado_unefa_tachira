import { useCallback, useMemo, useState } from 'react'
import { matchesSearchQuery } from '../../../utils/search'
import { REGLAS_NORMATIVAS } from '../constants/participantesConstants'
import {
  getAlertasParticipante,
  getPermanenciaResumen,
  getProgramaConfig,
} from '../utils/participantesSelectors'

export function useTrayectoriaView(participantes, programaSeleccionado) {
  const [searchQuery, setSearchQuery] = useState('')
  const [cohorteFilter, setCohorteFilter] = useState('')
  const [condicionFilter, setCondicionFilter] = useState('')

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
    const enRiesgo = programCursantes.filter(
      (p) =>
        p.condicionAcademica === 'En Riesgo' ||
        p.condicionAcademica === 'Suspendido' ||
        (p.condicionAcademica !== 'Egresado' &&
          p.trayectoria.indiceAcademico > 0 &&
          p.trayectoria.indiceAcademico <
            REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA),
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
      return matchesSearchQuery(searchQuery, item, [item.expediente])
    })
  }, [programCursantes, searchQuery, cohorteFilter, condicionFilter])

  const hasActiveFilters = Boolean(
    searchQuery.trim() || cohorteFilter || condicionFilter,
  )

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setCohorteFilter('')
    setCondicionFilter('')
  }, [])

  return {
    countByPrograma,
    programTotalCount: programCursantes.length,
    searchQuery,
    setSearchQuery,
    cohorteFilter,
    setCohorteFilter,
    condicionFilter,
    setCondicionFilter,
    summary,
    filteredCursantes,
    hasActiveFilters,
    resetFilters,
  }
}
