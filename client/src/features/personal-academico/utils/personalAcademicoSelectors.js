import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../utils/personFormatters'
import { matchesSearchQuery } from '../../../utils/search'
import {
  JERARQUIA_GRADOS_ACADEMICOS,
  RECAUDOS_EXTERNOS,
} from '../constants/personalAcademicoConstants'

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

export function getProgramaNivel(programa) {
  return String(programa ?? '').startsWith('Doctorado')
    ? 'Doctorado'
    : 'Maestría'
}

export function isGradoAptoParaPrograma(gradoAcademico, programa) {
  const nivel = getProgramaNivel(programa)
  const rangoDocente = JERARQUIA_GRADOS_ACADEMICOS[gradoAcademico] ?? 0
  const rangoMinimo = JERARQUIA_GRADOS_ACADEMICOS[nivel] ?? 2
  return rangoDocente >= rangoMinimo
}

export function isTutorDisponibleEnPrograma(person, programa) {
  if (!person || !programa) return false
  return (
    Array.isArray(person.programas) &&
    person.programas.includes(programa) &&
    Boolean(person.disponible) &&
    Array.isArray(person.roles) &&
    person.roles.includes('Tutor') &&
    isGradoAptoParaPrograma(person.gradoAcademico, programa)
  )
}

function matchesPerson(person, candidate) {
  if (!person || !candidate) return false
  if (candidate.personalId && person.id && candidate.personalId === person.id) {
    return true
  }
  if (
    candidate.cedula &&
    person.cedula &&
    candidate.cedula.trim() === person.cedula.trim()
  ) {
    return true
  }
  return false
}

function formatParticipanteNombre(participante) {
  if (!participante) return '—'
  const apellidos = String(participante.apellidos ?? '').trim()
  const nombres = String(participante.nombres ?? '').trim()
  if (apellidos && nombres) return `${apellidos}, ${nombres}`
  return apellidos || nombres || '—'
}

/**
 * Cruza un docente contra los expedientes de Investigación para obtener sus
 * trabajos activos como Tutor y como Jurado Evaluador (respaldo Artículo 156).
 */
export function getTrabajosDocenteInvestigacion(person, expedientes = []) {
  if (!person || !Array.isArray(expedientes)) {
    return { tutorias: [], jurados: [], totalTutorias: 0, totalJurados: 0 }
  }

  const tutorias = []
  const jurados = []

  for (const exp of expedientes) {
    const participanteNombre = formatParticipanteNombre(exp.participante)

    if (matchesPerson(person, exp.tutor)) {
      tutorias.push({
        id: exp.id,
        codigo: exp.codigo,
        titulo: exp.titulo,
        programa: exp.programa,
        participanteNombre,
        rol: 'Tutor',
        estado: exp.estado,
      })
    }

    const principales = Array.isArray(exp.jurado?.principales)
      ? exp.jurado.principales
      : []
    const suplentes = Array.isArray(exp.jurado?.suplentes)
      ? exp.jurado.suplentes
      : []

    const miembroPrincipal = principales.find(
      (m) => !m.inhibido && matchesPerson(person, m),
    )
    if (miembroPrincipal) {
      jurados.push({
        id: exp.id,
        codigo: exp.codigo,
        titulo: exp.titulo,
        programa: exp.programa,
        participanteNombre,
        rol: miembroPrincipal.rolJurado || 'Miembro Principal',
        estado: exp.estado,
      })
      continue
    }

    const miembroSuplente = suplentes.find(
      (m) => !m.inhibido && matchesPerson(person, m),
    )
    if (miembroSuplente) {
      jurados.push({
        id: exp.id,
        codigo: exp.codigo,
        titulo: exp.titulo,
        programa: exp.programa,
        participanteNombre,
        rol: miembroSuplente.rolJurado || 'Suplente',
        estado: exp.estado,
      })
    }
  }

  return {
    tutorias,
    jurados,
    totalTutorias: tutorias.length,
    totalJurados: jurados.length,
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
