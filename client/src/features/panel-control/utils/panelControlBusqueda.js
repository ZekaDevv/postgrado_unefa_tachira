import { getNombreCompleto } from '../../../utils/personFormatters'
import {
  matchesSearchQuery,
  normalizeSearchText,
  stripCedulaFormatting,
} from '../../../utils/search'
import {
  INVESTIGACION_PATHS,
  PARTICIPANTES_PATHS,
  PERSONAL_ACADEMICO_PATHS,
} from '../../layout/constants/navigation'

export function buscarEnPrograma(query, data, programaSeleccionado) {
  if (!programaSeleccionado) return []
  const participantes = (data?.participantes ?? []).filter(
    (p) => p.programa === programaSeleccionado,
  )
  const personalAcademico = (data?.personalAcademico ?? []).filter(
    (p) =>
      Array.isArray(p.programas) && p.programas.includes(programaSeleccionado),
  )
  const investigaciones = (data?.investigaciones ?? []).filter(
    (e) => e.programa === programaSeleccionado,
  )

  const invPorCedula = new Map()
  for (const exp of investigaciones) {
    const key = stripCedulaFormatting(exp.participante?.cedula)
    if (key && !invPorCedula.has(key)) invPorCedula.set(key, exp)
  }

  const matchesTokenized = (person, extra = []) => {
    const trimmed = query.trim()
    if (!trimmed) return true
    if (matchesSearchQuery(trimmed, person, extra)) return true
    const tokens = normalizeSearchText(trimmed).split(/\s+/).filter(Boolean)
    if (tokens.length <= 1) return false
    const hay = normalizeSearchText(
      [person?.nombres, person?.apellidos, person?.cedula, ...extra].join(' '),
    )
    return tokens.every((t) => hay.includes(t))
  }

  const resultados = []
  const vistas = new Set()

  for (const part of participantes) {
    const key = stripCedulaFormatting(part.cedula)
    if (key) vistas.add(key)
    const inv = key ? invPorCedula.get(key) : null
    if (!matchesTokenized(part, [part.expediente, inv?.codigo, inv?.titulo])) {
      continue
    }
    const indice = Number(part.trayectoria?.indiceAcademico ?? 0)
    const tutorNombre = inv?.tutor
      ? getNombreCompleto(inv.tutor)
      : part.trayectoria?.investigacion?.tutorNombre || 'Sin tutor asignado'

    const rutaInvestigacion = inv
      ? inv.fase === 'defensas'
        ? INVESTIGACION_PATHS.defensasVeredictos
        : inv.fase === 'revisiones'
          ? INVESTIGACION_PATHS.entrevistasRevisiones
          : INVESTIGACION_PATHS.proyectosLineas
      : null

    resultados.push({
      id: `part-${part.id}`,
      tipo: 'participante',
      nombres: part.nombres,
      apellidos: part.apellidos,
      nombreCompleto: getNombreCompleto(part),
      cedula: part.cedula,
      fotoUrl: part.fotoUrl ?? '',
      rolOEstado: part.condicionAcademica,
      indiceOGradoLabel: 'Índice Académico',
      indiceOGradoValor:
        indice > 0
          ? `${indice.toFixed(2).replace('.', ',')} / 20`
          : 'Sin registro',
      trabajoInvestigacion:
        inv?.titulo ||
        part.trayectoria?.investigacion?.tituloTrabajo ||
        'Sin trabajo registrado',
      tutor: tutorNombre,
      rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
      rutaSecundaria: rutaInvestigacion,
      rutaSecundariaLabel: rutaInvestigacion ? 'Expediente' : null,
    })
  }

  for (const exp of investigaciones) {
    const key = stripCedulaFormatting(exp.participante?.cedula)
    if (!key || vistas.has(key)) continue
    vistas.add(key)
    if (!matchesTokenized(exp.participante, [exp.codigo, exp.titulo])) continue
    resultados.push({
      id: `inv-part-${exp.id}`,
      tipo: 'participante',
      nombres: exp.participante?.nombres ?? '',
      apellidos: exp.participante?.apellidos ?? '',
      nombreCompleto: getNombreCompleto(exp.participante),
      cedula: exp.participante?.cedula ?? '—',
      fotoUrl: '',
      rolOEstado: exp.estado,
      indiceOGradoLabel: 'Expediente',
      indiceOGradoValor: exp.codigo,
      trabajoInvestigacion: exp.titulo,
      tutor: exp.tutor ? getNombreCompleto(exp.tutor) : 'Sin tutor asignado',
      rutaDestino:
        exp.fase === 'defensas'
          ? INVESTIGACION_PATHS.defensasVeredictos
          : INVESTIGACION_PATHS.entrevistasRevisiones,
    })
  }

  for (const doc of personalAcademico) {
    if (!matchesTokenized(doc, [doc.gradoAcademico, doc.tituloProfesional])) {
      continue
    }
    const tutoriasProg = investigaciones.filter(
      (e) => e.tutor?.personalId === doc.id,
    )
    resultados.push({
      id: `doc-${doc.id}`,
      tipo: 'docente',
      nombres: doc.nombres,
      apellidos: doc.apellidos,
      nombreCompleto: getNombreCompleto(doc),
      cedula: doc.cedula,
      fotoUrl: doc.fotoUrl ?? '',
      rolOEstado: (doc.roles ?? []).join(', ') || 'Personal Académico',
      indiceOGradoLabel: 'Grado Académico',
      indiceOGradoValor: doc.gradoAcademico,
      trabajoInvestigacion:
        tutoriasProg.length > 0
          ? `${tutoriasProg.length} trabajo(s) en tutoría en este programa`
          : 'Sin tutorías activas en este programa',
      tutor: `${doc.procedencia} · ${doc.condicion}`,
      rutaDestino: PERSONAL_ACADEMICO_PATHS.directorio,
      rutaSecundaria: PERSONAL_ACADEMICO_PATHS.asignacionesCarga,
      rutaSecundariaLabel: 'Asignaciones',
    })
  }

  return resultados.sort((a, b) =>
    a.nombreCompleto.localeCompare(b.nombreCompleto, 'es'),
  )
}
