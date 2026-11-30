import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../utils/personFormatters'
import { matchesSearchQuery } from '../../../utils/search'
import { RECAUDOS_EXTERNOS } from '../constants/personalAcademicoConstants'

export { getApellidosYNombres, getNombreCompleto }

export function formatVinculacion(person) {
  if (!person) return ''
  return `${person.procedencia ?? 'Interno'} · ${person.condicion ?? 'Ordinario'}`
}

export function formatRolesList(roles) {
  if (!Array.isArray(roles) || roles.length === 0) return '—'
  return roles
    .map((rol) => (rol === 'Miembro de Comité Académico' ? 'Comité' : rol))
    .join(', ')
}

export function getRecaudosResumen(person) {
  if (!person || person.procedencia !== 'Externo') {
    return {
      isExterno: false,
      completed: 0,
      total: RECAUDOS_EXTERNOS.length,
      isComplete: true,
    }
  }

  const completed = RECAUDOS_EXTERNOS.filter((item) =>
    Boolean(person.recaudosExterno?.[item.key]),
  ).length

  return {
    isExterno: true,
    completed,
    total: RECAUDOS_EXTERNOS.length,
    isComplete: completed === RECAUDOS_EXTERNOS.length,
  }
}

export function filterPersonalRecords(
  personal,
  { searchQuery, gradoFilter, procedenciaFilter, rolFilter },
) {
  return personal.filter((item) => {
    if (gradoFilter && item.gradoAcademico !== gradoFilter) return false
    if (procedenciaFilter && item.procedencia !== procedenciaFilter) {
      return false
    }
    if (rolFilter && !item.roles.includes(rolFilter)) return false

    return matchesSearchQuery(searchQuery, item, [item.tituloProfesional])
  })
}

export function computePersonalStats(personal) {
  const total = personal.length
  const doctores = personal.filter(
    (item) =>
      item.gradoAcademico === 'Doctorado' ||
      item.gradoAcademico === 'Postdoctorado',
  ).length
  const magisteres = personal.filter(
    (item) => item.gradoAcademico === 'Maestría',
  ).length
  const externos = personal.filter(
    (item) => item.procedencia === 'Externo',
  ).length
  const disponibles = personal.filter((item) => item.disponible).length

  return { total, doctores, magisteres, externos, disponibles }
}
