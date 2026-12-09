import { getNombreCompleto } from '../../../utils/personFormatters'
import { PARTICIPANTES_PATHS } from '../../layout/constants/navigation'
import { REGLAS_NORMATIVAS } from '../../participantes/constants/participantesConstants'
import { getPermanenciaResumen } from '../../participantes/utils/participantesSelectors'
import { isCursanteSeguimientoAcademico } from '../../participantes/utils/participantesSituacion'
import { PROGRAMAS_POSTGRADO } from '../constants/panelControlConstants'
import {
  collectPlazosPrograma,
  collectTutoriaJuradoPrograma,
} from './panelControlAlertasInvestigacion'
import { buildRutaConPrograma } from './panelControlNavigation'

export function getNivelDePrograma(nombrePrograma) {
  const match = PROGRAMAS_POSTGRADO.find((p) => p.nombre === nombrePrograma)
  if (match) return match.nivel
  return typeof nombrePrograma === 'string' &&
    nombrePrograma.startsWith('Doctorado')
    ? 'Doctorado'
    : 'Maestría'
}

function collectPermanenciaPrograma(participantes, referenceDate) {
  const alertas = []
  for (const part of participantes) {
    if (!isCursanteSeguimientoAcademico(part)) {
      continue
    }
    const nombre = getNombreCompleto(part)
    const buscar = part.cedula || nombre
    const rutaDestino = buildRutaConPrograma(
      PARTICIPANTES_PATHS.trayectoriaAcademica,
      null,
      { situacion: 'alerta', buscar },
    )
    const indice = Number(part.trayectoria?.indiceAcademico ?? 0)

    if (
      indice > 0 &&
      indice < REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA
    ) {
      alertas.push({
        id: `indice-${part.id}`,
        tabId: 'permanencia',
        critica: true,
        titulo: 'Índice acumulado inferior al mínimo reglamentario',
        participanteNombre: nombre,
        detalle: `Índice ${indice.toFixed(2).replace('.', ',')} puntos (mínimo 14,50)`,
        rutaDestino,
      })
    }

    if (!part.fechaIngreso) continue
    const permanencia = getPermanenciaResumen(part, referenceDate)

    if (permanencia.estado === 'Vencida') {
      alertas.push({
        id: `perm-vencida-${part.id}`,
        tabId: 'permanencia',
        critica: true,
        titulo: 'Tiempo máximo de permanencia vencido',
        participanteNombre: nombre,
        detalle: `Límite de ${permanencia.aniosPermitidos} años vencido el ${permanencia.fechaLimite}`,
        rutaDestino,
      })
    } else if (permanencia.estado === 'Por vencer') {
      alertas.push({
        id: `perm-proxima-${part.id}`,
        tabId: 'permanencia',
        critica: false,
        titulo: 'Permanencia próxima al límite máximo',
        participanteNombre: nombre,
        detalle: `Restan ${permanencia.mesesRestantes} mes(es) del límite de ${permanencia.aniosPermitidos} años (${permanencia.fechaLimite})`,
        rutaDestino,
      })
    }
  }
  return alertas
}

export function computeAlertasPorPrograma(
  { participantes = [], personalAcademico = [], investigaciones = [] } = {},
  programaSeleccionado,
  referenceDate = new Date(),
) {
  if (!programaSeleccionado) {
    return { plazos: [], permanencia: [], tutoria: [] }
  }

  const partProg = participantes.filter(
    (p) => p.programa === programaSeleccionado,
  )
  const persProg = personalAcademico.filter(
    (p) =>
      Array.isArray(p.programas) && p.programas.includes(programaSeleccionado),
  )
  const invProg = investigaciones.filter(
    (e) => e.programa === programaSeleccionado,
  )

  const sortCriticas = (list) =>
    [...list].sort((a, b) => {
      if (a.critica !== b.critica) return a.critica ? -1 : 1
      return a.participanteNombre.localeCompare(b.participanteNombre, 'es')
    })

  return {
    plazos: sortCriticas(
      collectPlazosPrograma(invProg, referenceDate, getNivelDePrograma),
    ),
    permanencia: sortCriticas(
      collectPermanenciaPrograma(partProg, referenceDate),
    ),
    tutoria: sortCriticas(
      collectTutoriaJuradoPrograma(invProg, persProg, getNivelDePrograma),
    ),
  }
}
