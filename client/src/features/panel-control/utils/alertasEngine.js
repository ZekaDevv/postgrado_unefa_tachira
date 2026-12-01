import { recolectarAlertasInvestigacion } from './alertasInvestigacionRules'
import {
  recolectarAlertasParticipantes,
  recolectarAlertasPersonal,
} from './alertasParticipantesRules'

const SEVERIDAD_ORDEN = { critica: 1, preventiva: 2, tramite: 3, atendida: 4 }

export function generarAlertasNormativas(
  {
    participantes = [],
    personalAcademico = [],
    investigaciones = [],
    atendidasMap = new Map(),
  } = {},
  referenceDate = new Date(),
) {
  const raw = [
    ...recolectarAlertasInvestigacion(investigaciones, referenceDate),
    ...recolectarAlertasParticipantes(participantes, referenceDate),
    ...recolectarAlertasPersonal(personalAcademico),
  ]

  return raw
    .map((item) => {
      const atendida = atendidasMap.has(item.id)
      return {
        ...item,
        severidad: atendida ? 'atendida' : item.severidadBase,
        atendida,
        fechaAtencion: atendidasMap.get(item.id) ?? null,
      }
    })
    .sort((a, b) => {
      const sevDiff =
        (SEVERIDAD_ORDEN[a.severidad] ?? 9) -
        (SEVERIDAD_ORDEN[b.severidad] ?? 9)
      if (sevDiff !== 0) return sevDiff
      return a.nombreCompleto.localeCompare(b.nombreCompleto, 'es')
    })
}

export function computeConteosAlertas(alertas = []) {
  const counts = {
    todas: alertas.length,
    critica: 0,
    preventiva: 0,
    tramite: 0,
    atendida: 0,
  }
  for (const item of alertas) {
    if (Object.hasOwn(counts, item.severidad)) {
      counts[item.severidad] += 1
    }
  }
  return counts
}
