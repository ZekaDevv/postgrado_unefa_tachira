import { useMemo, useState } from 'react'
import { PROGRAMAS_POSTGRADO } from '../constants/personalAcademicoConstants'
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
  const [activeKpiFilter, setActiveKpiFilter] = useState('todos')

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
  }, [enrichedProgram, filteredIdsSet, activeKpiFilter])

  return {
    activeKpiFilter,
    setActiveKpiFilter,
    programGroups,
    enrichedProgram,
    counts,
    rows,
  }
}
