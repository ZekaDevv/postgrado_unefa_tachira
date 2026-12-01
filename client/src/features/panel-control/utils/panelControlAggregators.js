import {
  CONDICIONES_ESCOLARIDAD_ACTIVA,
  CONDICIONES_PARTICIPANTE_ACTIVO,
  ESTADOS_INVESTIGACION_CERRADOS,
  PROGRAMAS_POSTGRADO_CATALOGO,
  PROGRESO_POR_ESTADO_INVESTIGACION,
} from '../constants/panelControlConstants'

export function getNivelDePrograma(nombrePrograma) {
  const match = PROGRAMAS_POSTGRADO_CATALOGO.find(
    (item) => item.nombre === nombrePrograma,
  )
  if (match) return match.nivel
  return typeof nombrePrograma === 'string' &&
    nombrePrograma.startsWith('Doctorado')
    ? 'Doctorado'
    : 'Maestría'
}

export function isDefensaEvaluada(expediente) {
  return (
    Boolean(expediente?.veredicto?.resultado) ||
    expediente?.estado === 'Aprobado (Pend. Tomo)' ||
    expediente?.estado === 'Cerrado / Consignado' ||
    expediente?.estado === 'No Aprobado'
  )
}

export function isDefensaAprobada(expediente) {
  return (
    expediente?.veredicto?.resultado === 'Aprobado' ||
    expediente?.veredicto?.resultado === 'Aprobado con Mención' ||
    expediente?.estado === 'Aprobado (Pend. Tomo)' ||
    expediente?.estado === 'Cerrado / Consignado'
  )
}

export function summarizeParticipantes(partList) {
  let activos = 0
  let escolaridad = 0
  let soloTesis = 0
  let enRiesgo = 0
  let egresados = 0
  let aspirantes = 0
  let sumaIndices = 0
  let conteoIndices = 0

  for (const item of partList) {
    const cond = item.condicionAcademica
    if (CONDICIONES_PARTICIPANTE_ACTIVO.has(cond)) activos += 1
    if (CONDICIONES_ESCOLARIDAD_ACTIVA.has(cond)) escolaridad += 1
    if (cond === 'Solo Trabajo/Tesis') soloTesis += 1
    if (cond === 'En Riesgo' || cond === 'Suspendido') enRiesgo += 1
    if (cond === 'Egresado') egresados += 1
    if (cond === 'Aspirante') aspirantes += 1

    const indice = Number(item.trayectoria?.indiceAcademico ?? 0)
    if (cond !== 'Aspirante' && cond !== 'Retirado' && indice > 0) {
      sumaIndices += indice
      conteoIndices += 1
    }
  }

  return {
    participantesTotal: partList.length,
    participantesActivos: activos,
    participantesEscolaridad: escolaridad,
    participantesSoloTesis: soloTesis,
    participantesEnRiesgo: enRiesgo,
    participantesEgresados: egresados,
    participantesAspirantes: aspirantes,
    indiceAcademicoPromedio:
      conteoIndices > 0 ? Number((sumaIndices / conteoIndices).toFixed(2)) : 0,
  }
}

export function summarizePersonal(persList) {
  let activos = 0
  let tutores = 0
  for (const person of persList) {
    if (!person.disponible) continue
    activos += 1
    if (Array.isArray(person.roles) && person.roles.includes('Tutor')) {
      tutores += 1
    }
  }
  return {
    personalTotal: persList.length,
    personalDocenteActivo: activos,
    tutoresDisponibles: tutores,
  }
}

export function summarizeInvestigaciones(invList) {
  let enCurso = 0
  let proyectos = 0
  let revisiones = 0
  let defensas = 0
  let consignados = 0
  let entrevistasOAptos = 0
  let defensasEvaluadas = 0
  let defensasAprobadas = 0
  let defensasProgramadas = 0
  let defensasConMencion = 0
  let sumaProgreso = 0

  for (const exp of invList) {
    if (!ESTADOS_INVESTIGACION_CERRADOS.has(exp.estado)) enCurso += 1
    if (exp.fase === 'proyectos') proyectos += 1
    if (exp.fase === 'revisiones') revisiones += 1
    if (exp.fase === 'defensas') defensas += 1
    if (exp.estado === 'Proyecto Consignado') consignados += 1
    if (
      exp.estado === 'Entrevista Privada' ||
      exp.estado === 'Apto para Defensa'
    ) {
      entrevistasOAptos += 1
    }
    if (isDefensaEvaluada(exp)) defensasEvaluadas += 1
    if (isDefensaAprobada(exp)) defensasAprobadas += 1
    if (exp.estado === 'Defensa Programada') defensasProgramadas += 1
    if (exp.veredicto?.resultado === 'Aprobado con Mención') {
      defensasConMencion += 1
    }
    sumaProgreso += PROGRESO_POR_ESTADO_INVESTIGACION[exp.estado] ?? 0
  }

  return {
    investigacionesTotal: invList.length,
    investigacionesEnCurso: enCurso,
    investigacionesPorEtapa: { proyectos, revisiones, defensas },
    consignados,
    entrevistasOAptos,
    defensasEvaluadas,
    defensasAprobadas,
    defensasProgramadas,
    defensasConMencion,
    avanceInvestigativoPct:
      invList.length > 0 ? Math.round(sumaProgreso / invList.length) : 0,
  }
}
