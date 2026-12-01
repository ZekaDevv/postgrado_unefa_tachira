import { getNombreCompleto } from '../../../utils/personFormatters'
import { INVESTIGACION_PATHS } from '../../layout/constants/navigation'
import { filterByNivel } from './resumenSelectors'

const MESES_CORTOS = [
  'ENE',
  'FEB',
  'MAR',
  'ABR',
  'MAY',
  'JUN',
  'JUL',
  'AGO',
  'SEP',
  'OCT',
  'NOV',
  'DIC',
]

function parseFechaCalendario(fechaIso) {
  if (!fechaIso) return null
  const date = new Date(`${fechaIso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return null
  return {
    dia: String(date.getDate()).padStart(2, '0'),
    mesCorto: MESES_CORTOS[date.getMonth()] ?? 'MES',
    timestamp: date.getTime(),
  }
}

export function computeProximasDefensas(
  investigaciones = [],
  nivelFilter = 'Todos',
) {
  const { investigaciones: list } = filterByNivel(
    [],
    [],
    investigaciones,
    nivelFilter,
  )
  const eventos = []

  for (const exp of list) {
    if (
      exp.estado === 'Defensa Programada' ||
      exp.estado === 'Suspendida / Reprogramada'
    ) {
      const fechaIso =
        exp.estado === 'Suspendida / Reprogramada'
          ? exp.defensa?.nuevaFechaTentativa || exp.defensa?.fecha
          : exp.defensa?.fecha
      const cal = parseFechaCalendario(fechaIso)
      if (!cal) continue
      eventos.push({
        id: `def-${exp.id}`,
        codigo: exp.codigo,
        tipoEvento:
          exp.estado === 'Suspendida / Reprogramada'
            ? 'Defensa por Reprogramar'
            : 'Defensa Pública',
        tone: exp.estado === 'Suspendida / Reprogramada' ? 'warning' : 'accent',
        dia: cal.dia,
        mesCorto: cal.mesCorto,
        fechaIso,
        timestamp: cal.timestamp,
        hora: exp.defensa?.hora || 'Por definir',
        lugar: exp.defensa?.lugar || 'Sede Postgrado UNEFA Táchira',
        participanteNombre: getNombreCompleto(exp.participante),
        programa: exp.programa,
        titulo: exp.titulo,
        rutaDestino: INVESTIGACION_PATHS.defensasVeredictos,
      })
    } else if (
      (exp.estado === 'Entrevista Privada' ||
        exp.estado === 'Apto para Defensa') &&
      exp.entrevistaPrivada?.fecha
    ) {
      const cal = parseFechaCalendario(exp.entrevistaPrivada.fecha)
      if (!cal) continue
      eventos.push({
        id: `ent-${exp.id}`,
        codigo: exp.codigo,
        tipoEvento: 'Entrevista Privada',
        tone: 'info',
        dia: cal.dia,
        mesCorto: cal.mesCorto,
        fechaIso: exp.entrevistaPrivada.fecha,
        timestamp: cal.timestamp,
        hora: exp.entrevistaPrivada.modalidad || 'Presencial',
        lugar: exp.entrevistaPrivada.numeroActa || 'Comité y Jurado',
        participanteNombre: getNombreCompleto(exp.participante),
        programa: exp.programa,
        titulo: exp.titulo,
        rutaDestino: INVESTIGACION_PATHS.entrevistasRevisiones,
      })
    }
  }

  return eventos.sort((a, b) => a.timestamp - b.timestamp)
}
