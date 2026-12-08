import { REGLAS_NORMATIVAS } from '../constants/participantesConstants'
import { getPermanenciaResumen } from './participantesSelectors'

const CONDICIONES_SEGUIMIENTO_ACADEMICO = new Set([
  'Activo',
  'Solo Trabajo/Tesis',
  'En Riesgo',
  'Suspendido',
])

export function isParticipanteActivo(participante) {
  return participante?.condicionAcademica === 'Activo'
}

export function isCursanteSeguimientoAcademico(participante) {
  return CONDICIONES_SEGUIMIENTO_ACADEMICO.has(
    participante?.condicionAcademica,
  )
}

export function hasAlertaSituacionAcademica(
  participante,
  referenceDate = new Date(),
) {
  if (!isCursanteSeguimientoAcademico(participante)) return false
  const cond = participante.condicionAcademica
  if (cond === 'En Riesgo' || cond === 'Suspendido') return true

  const indice = Number(participante.trayectoria?.indiceAcademico ?? 0)
  if (indice > 0 && indice < REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA) {
    return true
  }

  const permanencia = getPermanenciaResumen(participante, referenceDate)
  return permanencia.estado === 'Vencida' || permanencia.estado === 'Por vencer'
}

export function getSituacionAcademicaEstado(
  participante,
  referenceDate = new Date(),
) {
  if (!isCursanteSeguimientoAcademico(participante)) return null
  return hasAlertaSituacionAcademica(participante, referenceDate)
    ? 'alerta'
    : 'regular'
}
