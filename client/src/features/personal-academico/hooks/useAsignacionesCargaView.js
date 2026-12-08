import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { PROGRAMAS_POSTGRADO } from '../constants/personalAcademicoConstants'
import { isTutorDisponibleEnPrograma } from '../utils/personalAcademicoSelectors'
import { getTrabajosDocenteInvestigacion } from './usePersonalAcademico'
import { buildPersonalProgramGroups } from './usePersonalProgramaScope'

function buildProgramEnrichedRows(personal, expedientes, programa) {
  const expProg = expedientes.filter((e) => e.programa === programa)
  const list = []
  for (const person of personal) {
    const trabajos = getTrabajosDocenteInvestigacion(person, expProg)
    const unidadesPrograma = person.unidadesCurriculares.filter(
      (u) => !u.programa || u.programa === programa,
    )
    const pertenece =
      person.programas.includes(programa) ||
      unidadesPrograma.length > 0 ||
      trabajos.totalTutorias > 0 ||
      trabajos.totalJurados > 0
    if (!pertenece) continue
    list.push({
      person,
      unidadesPrograma,
      trabajos,
      totalTutorias: trabajos.totalTutorias,
      totalJurados: trabajos.totalJurados,
    })
  }
  return list
}

export function useAsignacionesCargaView(
  personal,
  filteredPersonal,
  expedientes,
  programaSeleccionado,
) {
  const [searchParams, setSearchParams] = useSearchParams()
  const filtroParam = searchParams.get('filtro') ?? ''
  const isTutoresFilter = filtroParam === 'tutores'

  const [activeKpiFilter, setActiveKpiFilterState] = useState('todos')

  const clearUrlFilters = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('filtro')
        next.delete('buscar')
        return next
      },
      { replace: true },
    )
  }, [setSearchParams])

  const setActiveKpiFilter = useCallback(
    (nextMode) => {
      setActiveKpiFilterState(nextMode)
      if (isTutoresFilter) {
        setSearchParams(
          (prev) => {
            const next = new URLSearchParams(prev)
            next.delete('filtro')
            return next
          },
          { replace: true },
        )
      }
    },
    [isTutoresFilter, setSearchParams],
  )

  const programGroups = useMemo(() => {
    const metricMap = new Map()
    for (const prog of PROGRAMAS_POSTGRADO) {
      const count = buildProgramEnrichedRows(personal, expedientes, prog).length
      metricMap.set(prog, `${count} docentes vinculados`)
    }
    return buildPersonalProgramGroups(metricMap)
  }, [personal, expedientes])

  const enrichedProgram = useMemo(() => {
    if (!programaSeleccionado) return []
    return buildProgramEnrichedRows(personal, expedientes, programaSeleccionado)
  }, [personal, expedientes, programaSeleccionado])

  const counts = useMemo(
    () => ({
      todos: enrichedProgram.length,
      unidades: enrichedProgram.filter((r) => r.unidadesPrograma.length > 0)
        .length,
      tutorias: enrichedProgram.filter((r) => r.totalTutorias > 0).length,
      jurados: enrichedProgram.filter((r) => r.totalJurados > 0).length,
    }),
    [enrichedProgram],
  )

  const filteredIdsSet = useMemo(
    () => new Set(filteredPersonal.map((p) => p.id)),
    [filteredPersonal],
  )

  const rows = useMemo(() => {
    return enrichedProgram
      .filter((row) => {
        if (!filteredIdsSet.has(row.person.id)) return false
        if (
          isTutoresFilter &&
          !isTutorDisponibleEnPrograma(row.person, programaSeleccionado)
        ) {
          return false
        }
        if (activeKpiFilter === 'unidades') {
          return row.unidadesPrograma.length > 0
        }
        if (activeKpiFilter === 'tutorias') return row.totalTutorias > 0
        if (activeKpiFilter === 'jurados') return row.totalJurados > 0
        return true
      })
      .sort(
        (a, b) =>
          b.totalTutorias +
          b.totalJurados -
          (a.totalTutorias + a.totalJurados),
      )
  }, [
    enrichedProgram,
    filteredIdsSet,
    isTutoresFilter,
    programaSeleccionado,
    activeKpiFilter,
  ])

  return {
    activeKpiFilter: isTutoresFilter ? '' : activeKpiFilter,
    setActiveKpiFilter,
    isTutoresFilter,
    clearUrlFilters,
    programGroups,
    enrichedProgram,
    counts,
    rows,
  }
}
