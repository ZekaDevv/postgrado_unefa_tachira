import {
  CATEGORIAS_ACTIVIDAD,
  ESTADOS_ACTIVIDAD,
  ESTADOS_COMPROMISO,
  ORIGENES_COMPROMISO,
  PERIODOS_PLANIFICACION,
  PROGRAMAS_PLANIFICACION,
} from '../constants/planificacionConstants'

export function generateNextCode(records, prefix) {
  const pattern = new RegExp(`^${prefix}-(\\d+)$`, 'i')
  const maxNumber = records.reduce((max, item) => {
    const match = pattern.exec(String(item.id ?? ''))
    if (!match) return max
    const parsed = Number.parseInt(match[1], 10)
    return Number.isNaN(parsed) ? max : Math.max(max, parsed)
  }, 0)
  return `${prefix}-${String(maxNumber + 1).padStart(3, '0')}`
}

export function normalizeActividad(record) {
  const fechaInicio = String(record.fechaInicio ?? '').trim()
  const fechaFin = String(record.fechaFin ?? '').trim() || fechaInicio

  return {
    id: String(record.id ?? ''),
    titulo: String(record.titulo ?? '').trim(),
    categoria: CATEGORIAS_ACTIVIDAD.includes(record.categoria)
      ? record.categoria
      : CATEGORIAS_ACTIVIDAD[0],
    programa: PROGRAMAS_PLANIFICACION.includes(record.programa)
      ? record.programa
      : PROGRAMAS_PLANIFICACION[0],
    periodo: String(record.periodo ?? PERIODOS_PLANIFICACION[0]).trim(),
    fechaInicio,
    fechaFin,
    hora: String(record.hora ?? '').trim(),
    responsable: String(record.responsable ?? '').trim(),
    responsableCargo: String(record.responsableCargo ?? '').trim(),
    responsableFotoUrl: String(record.responsableFotoUrl ?? '').trim(),
    lugar: String(record.lugar ?? '').trim(),
    estado: ESTADOS_ACTIVIDAD.includes(record.estado)
      ? record.estado
      : 'Programada',
    descripcion: String(record.descripcion ?? '').trim(),
    evidencia: String(record.evidencia ?? '').trim(),
  }
}

export function normalizeCompromiso(record) {
  return {
    id: String(record.id ?? ''),
    titulo: String(record.titulo ?? '').trim(),
    origen: ORIGENES_COMPROMISO.includes(record.origen)
      ? record.origen
      : ORIGENES_COMPROMISO[0],
    programa: PROGRAMAS_PLANIFICACION.includes(record.programa)
      ? record.programa
      : PROGRAMAS_PLANIFICACION[0],
    responsable: String(record.responsable ?? '').trim(),
    responsableCargo: String(record.responsableCargo ?? '').trim(),
    responsableFotoUrl: String(record.responsableFotoUrl ?? '').trim(),
    fechaPrevista: String(record.fechaPrevista ?? '').trim(),
    fechaCumplimiento: record.fechaCumplimiento
      ? String(record.fechaCumplimiento).trim()
      : null,
    estado: ESTADOS_COMPROMISO.includes(record.estado)
      ? record.estado
      : 'Pendiente',
    descripcion: String(record.descripcion ?? '').trim(),
    evidencia: String(record.evidencia ?? '').trim(),
  }
}
