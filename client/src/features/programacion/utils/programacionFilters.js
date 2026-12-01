import { normalizeSearchText } from '../../../utils/search'
import { AULAS_PRESET_NUMEROS } from '../constants/programacionConstants'
import { formatAulaLabel } from './programacionSelectors'

export function collectAulasFilterOptions(seccionesPeriodo = []) {
  const set = new Set(AULAS_PRESET_NUMEROS)
  seccionesPeriodo.forEach((sec) => {
    ;(sec.horarios ?? []).forEach((h) => {
      if (Number.isInteger(h.aulaNumero) && h.aulaNumero > 0) {
        set.add(h.aulaNumero)
      }
    })
  })
  return [...set].sort((a, b) => a - b)
}

export function filterSeccionesOferta(
  enrichedSecciones = [],
  {
    searchQuery = '',
    programaFilter = '',
    cohorteFilter = '',
    terminoFilter = '',
    aulaFilter = '',
    estadoFilter = '',
    onlyAlertas = false,
  } = {},
) {
  const query = normalizeSearchText(searchQuery)

  return enrichedSecciones.filter((item) => {
    if (programaFilter && item.programaId !== programaFilter) return false
    if (cohorteFilter && item.cohorteId !== cohorteFilter) return false
    if (terminoFilter && String(item.termino) !== String(terminoFilter)) {
      return false
    }
    if (estadoFilter && item.estado !== estadoFilter) return false

    if (aulaFilter) {
      if (aulaFilter === 'sin_aula') {
        const sinAula =
          (item.horarios ?? []).length === 0 ||
          (item.horarios ?? []).some((h) => !h.aulaNumero)
        if (!sinAula) return false
      } else {
        const targetNum = Number.parseInt(aulaFilter, 10)
        const hasAula = (item.horarios ?? []).some(
          (h) => h.aulaNumero === targetNum,
        )
        if (!hasAula) return false
      }
    }

    if (onlyAlertas && !item._hasAlertas) return false
    if (!query) return true

    const aulasText = (item.horarios ?? [])
      .map((h) => formatAulaLabel(h.aulaNumero))
      .join(' ')
    const haystack = [
      item.codigoAsignatura,
      item.nombreAsignatura,
      item.seccion,
      item.programaNombre,
      item.codigoCohorte,
      item.docente?.nombreCompleto,
      aulasText,
    ]
    return haystack.some((field) => normalizeSearchText(field).includes(query))
  })
}

export function groupSeccionesByCohorte(
  seccionesFiltradas = [],
  cohortesPeriodo = [],
) {
  const cohorteById = {}
  cohortesPeriodo.forEach((coh) => {
    cohorteById[coh.id] = coh
  })

  const groupedMap = new Map()
  seccionesFiltradas.forEach((sec) => {
    const key = sec.cohorteId || `${sec.programaId}-${sec.codigoCohorte}`
    if (!groupedMap.has(key)) {
      const cohorte = cohorteById[sec.cohorteId] ?? {
        id: sec.cohorteId,
        programaId: sec.programaId,
        programaNombre: sec.programaNombre,
        nivelPrograma: sec.nivelPrograma,
        codigoCohorte: sec.codigoCohorte,
        termino: sec.termino,
        estado: 'En Escolaridad',
      }
      groupedMap.set(key, { cohorte, secciones: [] })
    }
    groupedMap.get(key).secciones.push(sec)
  })

  return [...groupedMap.values()].sort((a, b) => {
    const progCmp = a.cohorte.programaNombre.localeCompare(
      b.cohorte.programaNombre,
      'es',
    )
    if (progCmp !== 0) return progCmp
    return String(b.cohorte.codigoCohorte).localeCompare(
      String(a.cohorte.codigoCohorte),
    )
  })
}

export function filterCohortesPeriodo(
  cohortesEnriched = [],
  {
    searchQuery = '',
    programaFilter = '',
    terminoFilter = '',
    estadoFilter = '',
    coberturaFilter = '',
  } = {},
) {
  const query = normalizeSearchText(searchQuery)

  return cohortesEnriched.filter((coh) => {
    if (programaFilter && coh.programaId !== programaFilter) return false
    if (terminoFilter && String(coh.termino) !== String(terminoFilter)) {
      return false
    }
    if (estadoFilter && coh.estado !== estadoFilter) return false
    if (coberturaFilter === 'con_secciones' && coh._seccionesCount === 0) {
      return false
    }
    if (coberturaFilter === 'sin_secciones' && coh._seccionesCount > 0) {
      return false
    }

    if (!query) return true

    const haystack = [
      coh.codigoCohorte,
      coh.id,
      coh.programaId,
      coh.programaNombre,
      coh.observaciones,
    ]
    return haystack.some((field) => normalizeSearchText(field).includes(query))
  })
}

export function groupCohortesByPrograma(
  cohortesFiltradas = [],
  programas = [],
  { programaFilter = '', hideEmpty = false } = {},
) {
  const byProg = new Map()
  cohortesFiltradas.forEach((coh) => {
    if (!byProg.has(coh.programaId)) byProg.set(coh.programaId, [])
    byProg.get(coh.programaId).push(coh)
  })

  return programas
    .filter((prog) => {
      if (programaFilter && prog.id !== programaFilter) return false
      const list = byProg.get(prog.id) ?? []
      if (hideEmpty && list.length === 0) return false
      return true
    })
    .map((prog) => ({
      programa: prog,
      cohortes: byProg.get(prog.id) ?? [],
    }))
}
