export const CALENDARIO_EXPORT_COLUMNS = [
  { id: 'id', label: 'Código', width: 12, defaultChecked: true },
  { id: 'titulo', label: 'Actividad', width: 38, defaultChecked: true },
  { id: 'categoria', label: 'Categoría', width: 24, defaultChecked: true },
  { id: 'programa', label: 'Programa', width: 32, defaultChecked: true },
  { id: 'periodo', label: 'Período', width: 12, defaultChecked: true },
  { id: 'fecha', label: 'Fecha / Rango', width: 22, defaultChecked: true },
  { id: 'hora', label: 'Hora', width: 10, defaultChecked: false },
  { id: 'responsable', label: 'Responsable', width: 30, defaultChecked: true },
  { id: 'lugar', label: 'Lugar', width: 24, defaultChecked: false },
  { id: 'estado', label: 'Estado', width: 16, defaultChecked: true },
  { id: 'evidencia', label: 'Evidencia', width: 32, defaultChecked: false },
]

export function extractCalendarioExportValue(item, colId) {
  switch (colId) {
    case 'id':
      return item.id
    case 'titulo':
      return item.titulo
    case 'categoria':
      return item.categoria
    case 'programa':
      return item.programa
    case 'periodo':
      return item.periodo
    case 'fecha':
      return item.fechaFin && item.fechaFin !== item.fechaInicio
        ? `${item.fechaInicio} a ${item.fechaFin}`
        : item.fechaInicio
    case 'hora':
      return item.hora || '—'
    case 'responsable':
      return item.responsable
    case 'lugar':
      return item.lugar || '—'
    case 'estado':
      return item._estadoEfectivo ?? item.estado
    case 'evidencia':
      return item.evidencia || '—'
    default:
      return ''
  }
}

export const COMPROMISOS_EXPORT_COLUMNS = [
  { id: 'id', label: 'Código', width: 12, defaultChecked: true },
  { id: 'titulo', label: 'Compromiso / Acuerdo', width: 38, defaultChecked: true },
  { id: 'origen', label: 'Instancia de Origen', width: 22, defaultChecked: true },
  { id: 'programa', label: 'Programa', width: 32, defaultChecked: true },
  { id: 'responsable', label: 'Responsable', width: 30, defaultChecked: true },
  {
    id: 'fechaPrevista',
    label: 'Fecha Prevista',
    width: 16,
    defaultChecked: true,
  },
  {
    id: 'fechaCumplimiento',
    label: 'Fecha Cumplimiento',
    width: 18,
    defaultChecked: true,
  },
  { id: 'estado', label: 'Estado', width: 16, defaultChecked: true },
  { id: 'evidencia', label: 'Evidencia', width: 36, defaultChecked: true },
]

export function extractCompromisoExportValue(item, colId) {
  switch (colId) {
    case 'id':
      return item.id
    case 'titulo':
      return item.titulo
    case 'origen':
      return item.origen
    case 'programa':
      return item.programa
    case 'responsable':
      return item.responsable
    case 'fechaPrevista':
      return item.fechaPrevista
    case 'fechaCumplimiento':
      return item.fechaCumplimiento || 'Pendiente'
    case 'estado':
      return item._estadoEfectivo ?? item.estado
    case 'evidencia':
      return item.evidencia || 'Sin evidencia'
    default:
      return ''
  }
}
