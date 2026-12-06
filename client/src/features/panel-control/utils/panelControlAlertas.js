import { getNombreCompleto } from '../../../utils/personFormatters'
import { PARTICIPANTES_PATHS } from '../../layout/constants/navigation'
import {
  CONDICIONES_PARTICIPANTE_ACTIVO,
  PROGRAMAS_POSTGRADO,
  UMBRALES_NORMATIVOS,
} from '../constants/panelControlConstants'
import {
  collectPlazosPrograma,
  collectTutoriaJuradoPrograma,
} from './panelControlAlertasInvestigacion'

export function getNivelDePrograma(nombrePrograma) {
  const match = PROGRAMAS_POSTGRADO.find((p) => p.nombre === nombrePrograma)
  if (match) return match.nivel
  return typeof nombrePrograma === 'string' &&
    nombrePrograma.startsWith('Doctorado')
    ? 'Doctorado'
    : 'Maestría'
}

export function calcularMesesPermanencia(
  fechaIngreso,
  aniosMaximos,
  referenceDate,
) {
  const ingreso = new Date(`${fechaIngreso}T00:00:00`)
  const limite = new Date(ingreso)
  limite.setFullYear(limite.getFullYear() + aniosMaximos)
  const mesesRestantes = Math.round(
    (limite.getTime() - referenceDate.getTime()) /
      (1000 * 60 * 60 * 24 * 30.4375),
  )
  return { mesesRestantes, fechaLimite: limite.toISOString().slice(0, 10) }
}

function collectPermanenciaPrograma(participantes, referenceDate) {
  const alertas = []
  for (const part of participantes) {
    const cond = part.condicionAcademica
    if (!CONDICIONES_PARTICIPANTE_ACTIVO.has(cond) && cond !== 'Suspendido') {
      continue
    }
    const nombre = getNombreCompleto(part)
    const indice = Number(part.trayectoria?.indiceAcademico ?? 0)

    if (
      indice > 0 &&
      indice < UMBRALES_NORMATIVOS.INDICE_MINIMO_PERMANENCIA
    ) {
      alertas.push({
        id: `indice-${part.id}`,
        tabId: 'permanencia',
        critica: true,
        titulo: 'Índice acumulado inferior al mínimo reglamentario',
        participanteNombre: nombre,
        detalle: `Índice ${indice.toFixed(2).replace('.', ',')} puntos (mínimo 14,50)`,
        rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
      })
    }

    if (!part.fechaIngreso) continue
    const nivel = getNivelDePrograma(part.programa)
    const baseAnios =
      UMBRALES_NORMATIVOS.PERMANENCIA_ANIOS_POR_NIVEL[nivel] ?? 4
    const aniosMaximos =
      baseAnios + Number(part.trayectoria?.prorrogaAprobadaAnios ?? 0)
    const { mesesRestantes, fechaLimite } = calcularMesesPermanencia(
      part.fechaIngreso,
      aniosMaximos,
      referenceDate,
    )

    if (mesesRestantes < 0) {
      alertas.push({
        id: `perm-vencida-${part.id}`,
        tabId: 'permanencia',
        critica: true,
        titulo: 'Tiempo máximo de permanencia vencido',
        participanteNombre: nombre,
        detalle: `Límite de ${aniosMaximos} años vencido el ${fechaLimite}`,
        rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
      })
    } else if (
      mesesRestantes <= UMBRALES_NORMATIVOS.MESES_AVISO_PERMANENCIA
    ) {
      alertas.push({
        id: `perm-proxima-${part.id}`,
        tabId: 'permanencia',
        critica: false,
        titulo: 'Permanencia próxima al límite máximo',
        participanteNombre: nombre,
        detalle: `Restan ${mesesRestantes} mes(es) del límite de ${aniosMaximos} años (${fechaLimite})`,
        rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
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
