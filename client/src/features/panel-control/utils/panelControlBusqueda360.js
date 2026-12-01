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
import { buildAlertasNormativas } from './panelControlAlertasHelpers'

function matchesPersonOrTokens(query, person, extraFields = []) {
  if (matchesSearchQuery(query, person, extraFields)) return true
  const tokens = normalizeSearchText(query).split(/\s+/).filter(Boolean)
  if (tokens.length <= 1) return false

  const haystack = normalizeSearchText(
    [
      person?.nombres,
      person?.apellidos,
      person?.cedula,
      ...extraFields,
    ].join(' '),
  )
  return tokens.every((token) => haystack.includes(token))
}

function getInvestigacionRoute(fase) {
  if (fase === 'defensas') return INVESTIGACION_PATHS.defensasVeredictos
  if (fase === 'revisiones') return INVESTIGACION_PATHS.entrevistasRevisiones
  return INVESTIGACION_PATHS.proyectosLineas
}

function buildParticipanteFicha(
  partRecord,
  invRecord,
  alertasPorCedula,
  fallbackFromInv = false,
) {
  const cedula = partRecord?.cedula ?? invRecord?.participante?.cedula ?? '—'
  const cedulaKey = stripCedulaFormatting(cedula)
  const nombreCompleto = getNombreCompleto(
    partRecord ?? invRecord?.participante,
  )
  const trayectoriaInv = partRecord?.trayectoria?.investigacion
  const hasInv = Boolean(invRecord || trayectoriaInv?.tituloTrabajo)

  const investigacion = hasInv
    ? {
        codigo: invRecord?.codigo ?? null,
        titulo: invRecord?.titulo ?? trayectoriaInv?.tituloTrabajo ?? '—',
        estado:
          invRecord?.estado ?? trayectoriaInv?.etapa ?? 'En seguimiento',
        lineaInvestigacion:
          invRecord?.lineaInvestigacion ??
          trayectoriaInv?.lineaInvestigacion ??
          '—',
        tutorNombre: invRecord?.tutor
          ? getNombreCompleto(invRecord.tutor)
          : trayectoriaInv?.tutorNombre || 'Sin tutor asignado',
        jurado: {
          principales: (invRecord?.jurado?.principales ?? []).map((m) => ({
            nombre: getNombreCompleto(m),
            procedencia: m.procedencia ?? 'Interno',
            inhibido: Boolean(m.inhibido),
          })),
          suplentes: (invRecord?.jurado?.suplentes ?? []).map((m) => ({
            nombre: getNombreCompleto(m),
            procedencia: m.procedencia ?? 'Interno',
            inhibido: Boolean(m.inhibido),
          })),
        },
        rutaDestino: getInvestigacionRoute(invRecord?.fase),
      }
    : null

  return {
    key: `participante-${partRecord?.id ?? invRecord?.id ?? cedulaKey}`,
    tipo: 'participante',
    tipoLabel: 'Participante',
    id: partRecord?.id ?? invRecord?.participante?.id ?? invRecord?.id,
    cedula,
    nombreCompleto,
    programa: partRecord?.programa ?? invRecord?.programa ?? '—',
    cohorte: partRecord?.cohorte ?? invRecord?.participante?.cohorte ?? '—',
    expediente:
      partRecord?.expediente ?? invRecord?.participante?.expediente ?? '—',
    indiceAcademico:
      partRecord?.trayectoria?.indiceAcademico > 0
        ? Number(partRecord.trayectoria.indiceAcademico)
        : null,
    estadoEscolaridad: fallbackFromInv
      ? 'En proceso de investigación'
      : (partRecord?.condicionAcademica ?? '—'),
    investigacion,
    alertas: alertasPorCedula.get(cedulaKey) ?? [],
    rutaDestino: fallbackFromInv
      ? getInvestigacionRoute(invRecord?.fase)
      : PARTICIPANTES_PATHS.trayectoriaAcademica,
  }
}

function buildDocenteFicha(person, investigaciones) {
  const cedulaKey = stripCedulaFormatting(person.cedula)
  const tutorias = []
  const jurados = []

  for (const exp of investigaciones) {
    const participanteNombre = getNombreCompleto(exp.participante)
    const esTutor =
      exp.tutor?.personalId === person.id ||
      (cedulaKey && stripCedulaFormatting(exp.tutor?.cedula) === cedulaKey)
    if (esTutor) {
      tutorias.push({
        codigo: exp.codigo,
        titulo: exp.titulo,
        programa: exp.programa,
        estado: exp.estado,
        participanteNombre,
        rutaDestino: getInvestigacionRoute(exp.fase),
      })
    }

    const principales = exp.jurado?.principales ?? []
    const suplentes = exp.jurado?.suplentes ?? []
    for (const [rolJurado, lista] of [
      ['Principal', principales],
      ['Suplente', suplentes],
    ]) {
      const match = lista.find(
        (m) =>
          m.personalId === person.id ||
          (cedulaKey && stripCedulaFormatting(m.cedula) === cedulaKey),
      )
      if (match) {
        jurados.push({
          codigo: exp.codigo,
          titulo: exp.titulo,
          programa: exp.programa,
          estado: exp.estado,
          participanteNombre,
          rolJurado,
          inhibido: Boolean(match.inhibido),
          rutaDestino: getInvestigacionRoute(exp.fase),
        })
      }
    }
  }

  return {
    key: `docente-${person.id}`,
    tipo: 'docente',
    tipoLabel: 'Personal Académico',
    id: person.id,
    cedula: person.cedula ?? '—',
    nombreCompleto: getNombreCompleto(person),
    gradoAcademico: person.gradoAcademico ?? '—',
    vinculacion: `${person.procedencia ?? 'Interno'} · ${person.condicion ?? 'Ordinario'}`,
    disponible: Boolean(person.disponible),
    roles: [...(person.roles ?? [])],
    programas: [...(person.programas ?? [])],
    tutoriasActivasTotal: Math.max(
      tutorias.length,
      Number(person.tutoriasActivas ?? 0),
    ),
    tutorias,
    jurados,
    rutaDestino: PERSONAL_ACADEMICO_PATHS.directorio,
  }
}

export function buscarTransversal360(
  query,
  { participantes = [], personalAcademico = [], investigaciones = [] } = {},
  alertasNormativas = null,
) {
  const normalizedQuery = normalizeSearchText(query)
  if (!normalizedQuery) return []

  const alertas =
    alertasNormativas ??
    buildAlertasNormativas({ participantes, personalAcademico, investigaciones })
  const alertasPorCedula = new Map()
  for (const alerta of alertas) {
    const key = stripCedulaFormatting(alerta.cedula)
    if (!key) continue
    const list = alertasPorCedula.get(key) ?? []
    list.push(alerta)
    alertasPorCedula.set(key, list)
  }

  const invPorCedula = new Map()
  for (const exp of investigaciones) {
    const key = stripCedulaFormatting(exp.participante?.cedula)
    if (key && !invPorCedula.has(key)) invPorCedula.set(key, exp)
  }

  const fichas = []
  const cedulasParticipantesVistas = new Set()

  for (const part of participantes) {
    const cedulaKey = stripCedulaFormatting(part.cedula)
    if (cedulaKey) cedulasParticipantesVistas.add(cedulaKey)
    const inv = cedulaKey ? invPorCedula.get(cedulaKey) : null
    if (
      matchesPersonOrTokens(query, part, [
        part.expediente,
        part.programa,
        inv?.codigo,
        inv?.titulo,
      ])
    ) {
      fichas.push(buildParticipanteFicha(part, inv, alertasPorCedula, false))
    }
  }

  for (const exp of investigaciones) {
    const cedulaKey = stripCedulaFormatting(exp.participante?.cedula)
    if (!cedulaKey || cedulasParticipantesVistas.has(cedulaKey)) continue
    cedulasParticipantesVistas.add(cedulaKey)
    if (
      matchesPersonOrTokens(query, exp.participante, [
        exp.participante?.expediente,
        exp.programa,
        exp.codigo,
        exp.titulo,
      ])
    ) {
      fichas.push(buildParticipanteFicha(null, exp, alertasPorCedula, true))
    }
  }

  for (const person of personalAcademico) {
    if (
      matchesPersonOrTokens(query, person, [
        person.gradoAcademico,
        person.tituloProfesional,
        ...(person.programas ?? []),
      ])
    ) {
      fichas.push(buildDocenteFicha(person, investigaciones))
    }
  }

  const plainQuery = stripCedulaFormatting(query)
  return fichas.sort((a, b) => {
    const aExact =
      plainQuery !== '' && stripCedulaFormatting(a.cedula) === plainQuery
    const bExact =
      plainQuery !== '' && stripCedulaFormatting(b.cedula) === plainQuery
    if (aExact !== bExact) return aExact ? -1 : 1
    return a.nombreCompleto.localeCompare(b.nombreCompleto, 'es')
  })
}
