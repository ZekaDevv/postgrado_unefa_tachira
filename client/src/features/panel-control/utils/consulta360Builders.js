import { getNombreCompleto } from '../../../utils/personFormatters'
import {
  matchesSearchQuery,
  normalizeSearchText,
  stripCedulaFormatting,
} from '../../../utils/search'
import {
  INVESTIGACION_PATHS,
  PARTICIPANTES_PATHS,
} from '../../layout/constants/navigation'
import { PROGRAMAS_POSTGRADO_CATALOGO } from '../constants/panelControlConstants'

function getNivelPrograma(nombrePrograma) {
  const found = PROGRAMAS_POSTGRADO_CATALOGO.find(
    (p) => p.nombre === nombrePrograma,
  )
  if (found) return found.nivel
  return typeof nombrePrograma === 'string' &&
    nombrePrograma.startsWith('Doctorado')
    ? 'Doctorado'
    : 'Maestría'
}

function getRutaInvestigacion(fase) {
  if (fase === 'defensas') return INVESTIGACION_PATHS.defensasVeredictos
  if (fase === 'revisiones') return INVESTIGACION_PATHS.entrevistasRevisiones
  return INVESTIGACION_PATHS.proyectosLineas
}

function buildPersonalIndex(personalAcademico = []) {
  const map = new Map()
  for (const person of personalAcademico) {
    if (person.id) map.set(person.id, person)
    const cedulaKey = stripCedulaFormatting(person.cedula)
    if (cedulaKey) map.set(cedulaKey, person)
  }
  return map
}

function buildPerfil(
  part,
  inv,
  personalIndex,
  alertasPorCedula,
  soloEnInvestigacion,
) {
  const cedula = part?.cedula ?? inv?.participante?.cedula ?? '—'
  const cedulaKey = stripCedulaFormatting(cedula)
  const nombreCompleto = getNombreCompleto(part ?? inv?.participante)
  const programa = part?.programa ?? inv?.programa ?? '—'
  const nivel = inv?.nivel || getNivelPrograma(programa)
  const condicionAcademica = soloEnInvestigacion
    ? 'En Proceso de Investigación'
    : (part?.condicionAcademica ?? '—')

  const trayInv = part?.trayectoria?.investigacion
  const tieneProyecto = Boolean(inv || trayInv?.tituloTrabajo)

  const tutorPersonal =
    personalIndex.get(inv?.tutor?.personalId) ??
    personalIndex.get(stripCedulaFormatting(inv?.tutor?.cedula))
  const tutorNombre = inv?.tutor
    ? getNombreCompleto(inv.tutor)
    : trayInv?.tutorNombre || ''
  const tutorAsignado = Boolean(tutorNombre)

  const principales = (inv?.jurado?.principales ?? []).filter((m) => !m.inhibido)
  const externosCount = principales.filter(
    (m) => m.procedencia === 'Externo',
  ).length

  let resumenJurado = 'Sin jurado designado'
  if (principales.length > 0) {
    resumenJurado = `${principales.length} principales (${externosCount} externo${externosCount === 1 ? '' : 's'})`
  }

  const alertasActivas = (alertasPorCedula.get(cedulaKey) ?? []).filter(
    (a) => !a.atendida,
  )
  const severidadPrincipal = alertasActivas[0]?.severidad ?? null

  const indiceRaw = Number(part?.trayectoria?.indiceAcademico ?? 0)
  const indiceAcademico = indiceRaw > 0 ? indiceRaw : null

  return {
    id: part?.id ?? inv?.participante?.id ?? inv?.id ?? cedulaKey,
    cedula,
    expediente: part?.expediente ?? inv?.participante?.expediente ?? '—',
    nombreCompleto,
    programa,
    nivel,
    cohorte: part?.cohorte ?? inv?.participante?.cohorte ?? '—',
    condicionAcademica,
    indiceAcademico,
    ucAprobadas: Number(part?.trayectoria?.unidadesCreditoAprobadas ?? 0),
    investigacion: {
      tieneProyecto,
      codigo: inv?.codigo ?? null,
      titulo:
        inv?.titulo ??
        trayInv?.tituloTrabajo ??
        part?.admision?.propuestaInvestigacion?.tituloTentativo ??
        'Sin proyecto registrado',
      lineaInvestigacion:
        inv?.lineaInvestigacion ??
        trayInv?.lineaInvestigacion ??
        part?.admision?.propuestaInvestigacion?.lineaInvestigacion ??
        '—',
      estado: inv?.estado ?? trayInv?.etapa ?? 'Sin iniciar',
      fase: inv?.fase ?? null,
    },
    tutor: {
      asignado: tutorAsignado,
      nombreCompleto: tutorAsignado ? tutorNombre : 'Sin tutor asignado',
      gradoAcademico:
        tutorPersonal?.gradoAcademico ?? inv?.tutor?.gradoAcademico ?? '',
    },
    juradoDefensa: {
      principalesCount: principales.length,
      externosCount,
      fechaDefensa: inv?.defensa?.fecha ?? null,
      veredicto: inv?.veredicto?.resultado ?? null,
      notaFinal: inv?.veredicto?.notaFinal ?? null,
      resumen: resumenJurado,
    },
    alertasActivas,
    conAlertas: alertasActivas.length > 0,
    severidadPrincipal,
    enFaseDefensa:
      inv?.fase === 'defensas' ||
      inv?.estado === 'Entrevista Privada' ||
      inv?.estado === 'Apto para Defensa',
    sinTutor:
      !tutorAsignado &&
      condicionAcademica !== 'Egresado' &&
      condicionAcademica !== 'Retirado' &&
      condicionAcademica !== 'Aspirante',
    rutaParticipante: PARTICIPANTES_PATHS.trayectoriaAcademica,
    rutaInvestigacion: getRutaInvestigacion(inv?.fase),
    rutaPrincipal: soloEnInvestigacion
      ? getRutaInvestigacion(inv?.fase)
      : PARTICIPANTES_PATHS.trayectoriaAcademica,
    soloEnInvestigacion,
    rawPerson: part ?? inv?.participante,
  }
}

export function buildPerfilesParticipantes360({
  participantes = [],
  personalAcademico = [],
  investigaciones = [],
  alertas = [],
} = {}) {
  const personalIndex = buildPersonalIndex(personalAcademico)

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

  const perfiles = []
  const cedulasVistas = new Set()

  for (const part of participantes) {
    const key = stripCedulaFormatting(part.cedula)
    if (key) cedulasVistas.add(key)
    const inv = key ? invPorCedula.get(key) : null
    perfiles.push(
      buildPerfil(part, inv, personalIndex, alertasPorCedula, false),
    )
  }

  for (const exp of investigaciones) {
    const key = stripCedulaFormatting(exp.participante?.cedula)
    if (!key || cedulasVistas.has(key)) continue
    cedulasVistas.add(key)
    perfiles.push(
      buildPerfil(null, exp, personalIndex, alertasPorCedula, true),
    )
  }

  return perfiles.sort((a, b) => {
    if (a.conAlertas !== b.conAlertas) return a.conAlertas ? -1 : 1
    return a.nombreCompleto.localeCompare(b.nombreCompleto, 'es')
  })
}

export function computeConteosConsulta360(perfiles = []) {
  return {
    todos: perfiles.length,
    con_alertas: perfiles.filter((p) => p.conAlertas).length,
    en_defensa: perfiles.filter((p) => p.enFaseDefensa).length,
    sin_tutor: perfiles.filter((p) => p.sinTutor).length,
  }
}

export function filtrarPerfiles360(
  perfiles = [],
  { searchQuery = '', quickFilter = 'todos' } = {},
) {
  return perfiles.filter((perfil) => {
    if (quickFilter === 'con_alertas' && !perfil.conAlertas) return false
    if (quickFilter === 'en_defensa' && !perfil.enFaseDefensa) return false
    if (quickFilter === 'sin_tutor' && !perfil.sinTutor) return false

    const trimmed = searchQuery.trim()
    if (!trimmed) return true

    const extra = [
      perfil.expediente,
      perfil.programa,
      perfil.investigacion.codigo,
      perfil.investigacion.titulo,
      perfil.tutor.nombreCompleto,
    ]
    if (matchesSearchQuery(trimmed, perfil.rawPerson, extra)) return true

    const tokens = normalizeSearchText(trimmed).split(/\s+/).filter(Boolean)
    if (tokens.length <= 1) return false
    const haystack = normalizeSearchText(
      [perfil.nombreCompleto, perfil.cedula, ...extra].join(' '),
    )
    return tokens.every((token) => haystack.includes(token))
  })
}
