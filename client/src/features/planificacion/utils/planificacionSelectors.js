import { getTodayIsoDate } from '../../../utils/fileDownload'

const ACTIVIDAD_ESTADO_RANK = {
  Vencida: 1,
  'En Curso': 2,
  Programada: 3,
  Reprogramada: 4,
  Cumplida: 5,
}

const COMPROMISO_ESTADO_RANK = {
  Vencido: 1,
  Pendiente: 2,
  'En Progreso': 3,
  Reprogramado: 4,
  Cumplido: 5,
}

export function diffDaysFromToday(isoDate, referenceIso = getTodayIsoDate()) {
  if (!isoDate) return null
  const target = new Date(`${isoDate}T00:00:00`)
  const ref = new Date(`${referenceIso}T00:00:00`)
  if (Number.isNaN(target.getTime()) || Number.isNaN(ref.getTime())) return null
  return Math.round((target.getTime() - ref.getTime()) / (1000 * 60 * 60 * 24))
}

export function getEffectiveActividadEstado(
  actividad,
  referenceIso = getTodayIsoDate(),
) {
  if (!actividad) return 'Programada'
  if (actividad.estado === 'Cumplida') return 'Cumplida'
  const diff = diffDaysFromToday(actividad.fechaFin || actividad.fechaInicio, referenceIso)
  if (diff !== null && diff < 0) return 'Vencida'
  return actividad.estado
}

export function getEffectiveCompromisoEstado(
  compromiso,
  referenceIso = getTodayIsoDate(),
) {
  if (!compromiso) return 'Pendiente'
  if (compromiso.estado === 'Cumplido') return 'Cumplido'
  const diff = diffDaysFromToday(compromiso.fechaPrevista, referenceIso)
  if (diff !== null && diff < 0) return 'Vencido'
  return compromiso.estado
}

export function sortActividades(list, referenceIso = getTodayIsoDate()) {
  return [...list].sort((a, b) => {
    const estadoA = getEffectiveActividadEstado(a, referenceIso)
    const estadoB = getEffectiveActividadEstado(b, referenceIso)
    const rankA = ACTIVIDAD_ESTADO_RANK[estadoA] ?? 9
    const rankB = ACTIVIDAD_ESTADO_RANK[estadoB] ?? 9
    if (rankA !== rankB) return rankA - rankB
    return String(a.fechaInicio).localeCompare(String(b.fechaInicio))
  })
}

export function sortCompromisos(list, referenceIso = getTodayIsoDate()) {
  return [...list].sort((a, b) => {
    const estadoA = getEffectiveCompromisoEstado(a, referenceIso)
    const estadoB = getEffectiveCompromisoEstado(b, referenceIso)
    const rankA = COMPROMISO_ESTADO_RANK[estadoA] ?? 9
    const rankB = COMPROMISO_ESTADO_RANK[estadoB] ?? 9
    if (rankA !== rankB) return rankA - rankB
    return String(a.fechaPrevista).localeCompare(String(b.fechaPrevista))
  })
}

export function computeCalendarioStats(actividades, referenceIso = getTodayIsoDate()) {
  let proximas7Dias = 0
  let vencidas = 0
  let cumplidas = 0

  for (const item of actividades) {
    const effective = getEffectiveActividadEstado(item, referenceIso)
    if (effective === 'Cumplida') {
      cumplidas += 1
      continue
    }
    if (effective === 'Vencida') {
      vencidas += 1
      continue
    }
    const diff = diffDaysFromToday(item.fechaInicio, referenceIso)
    if (diff !== null && diff >= 0 && diff <= 7) {
      proximas7Dias += 1
    }
  }

  return {
    total: actividades.length,
    proximas7Dias,
    vencidas,
    cumplidas,
  }
}

export function computeCompromisosStats(compromisos, referenceIso = getTodayIsoDate()) {
  let pendientes = 0
  let enProgreso = 0
  let vencidos = 0
  let cumplidos = 0

  for (const item of compromisos) {
    const effective = getEffectiveCompromisoEstado(item, referenceIso)
    if (effective === 'Cumplido') cumplidos += 1
    else if (effective === 'Vencido') vencidos += 1
    else if (effective === 'En Progreso') enProgreso += 1
    else pendientes += 1
  }

  return {
    total: compromisos.length,
    pendientes,
    enProgreso,
    vencidos,
    cumplidos,
    tasaCumplimiento:
      compromisos.length > 0
        ? Math.round((cumplidos / compromisos.length) * 100)
        : 0,
  }
}

export function buildMonthGrid(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1)
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  // Lunes = 0 ... Domingo = 6
  const startOffset = (firstDay.getDay() + 6) % 7
  const cells = []

  for (let i = 0; i < startOffset; i += 1) {
    cells.push(null)
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const mm = String(monthIndex + 1).padStart(2, '0')
    const dd = String(day).padStart(2, '0')
    cells.push({
      day,
      iso: `${year}-${mm}-${dd}`,
    })
  }
  while (cells.length % 7 !== 0) {
    cells.push(null)
  }
  return cells
}
