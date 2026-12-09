import { ROL_LABELS } from '../constants/administracionConstants'
import { formatShortDate } from './administracionNormalizer'

export const PROGRAMAS_EXPORT_COLUMNS = [
  { id: 'codigo', label: 'Código', defaultChecked: true },
  { id: 'nombre', label: 'Nombre Oficial', defaultChecked: true },
  { id: 'nivel', label: 'Nivel Académico', defaultChecked: true },
  { id: 'coordinador', label: 'Coordinador Designado', defaultChecked: true },
  { id: 'vigencia', label: 'Vigencia Designación', defaultChecked: true },
  { id: 'versionPlan', label: 'Plan de Estudios', defaultChecked: true },
  {
    id: 'ucMinimas',
    label: 'Unidades de Crédito Mínimas',
    defaultChecked: true,
    type: 'number',
  },
  {
    id: 'permanenciaMaxAnios',
    label: 'Permanencia Máxima (años)',
    defaultChecked: true,
    type: 'number',
  },
  { id: 'estado', label: 'Estado', defaultChecked: true },
]

export function extractProgramaExportValue(item, colId) {
  if (colId === 'vigencia') {
    if (!item.vigenciaInicio && !item.vigenciaFin) return 'Sin vigencia registrada'
    return `${formatShortDate(item.vigenciaInicio)} — ${formatShortDate(item.vigenciaFin)}`
  }
  return item[colId] ?? '—'
}

export const USUARIOS_EXPORT_COLUMNS = [
  { id: 'usuario', label: 'Usuario', defaultChecked: true },
  { id: 'nombreCompleto', label: 'Nombre Completo', defaultChecked: true },
  { id: 'cedula', label: 'Cédula', defaultChecked: true },
  { id: 'cargo', label: 'Cargo Institucional', defaultChecked: true },
  { id: 'rol', label: 'Rol de Acceso', defaultChecked: true },
  { id: 'programaAsignado', label: 'Alcance / Programa', defaultChecked: true },
  { id: 'correo', label: 'Correo Institucional', defaultChecked: true },
  { id: 'estado', label: 'Estado', defaultChecked: true },
  { id: 'ultimoAcceso', label: 'Último Acceso', defaultChecked: false },
]

export function extractUsuarioExportValue(item, colId) {
  if (colId === 'nombreCompleto') {
    return `${item.nombres} ${item.apellidos}`.trim()
  }
  if (colId === 'rol') {
    return ROL_LABELS[item.rol] ?? item.rol
  }
  if (colId === 'estado') {
    return item.activo ? 'Activo' : 'Inactivo'
  }
  return item[colId] ?? '—'
}

export const AUDITORIA_EXPORT_COLUMNS = [
  { id: 'id', label: 'Referencia', defaultChecked: true },
  { id: 'fechaHora', label: 'Fecha y Hora', defaultChecked: true },
  { id: 'usuario', label: 'Usuario', defaultChecked: true },
  { id: 'rol', label: 'Rol', defaultChecked: true },
  { id: 'modulo', label: 'Módulo', defaultChecked: true },
  { id: 'accion', label: 'Tipo de Acción', defaultChecked: true },
  { id: 'entidad', label: 'Registro / Entidad', defaultChecked: true },
  { id: 'resultado', label: 'Resultado', defaultChecked: true },
  { id: 'detalle', label: 'Detalle', defaultChecked: true },
]

export function extractAuditoriaExportValue(item, colId) {
  if (colId === 'rol') {
    return ROL_LABELS[item.rol] ?? item.rol
  }
  return item[colId] ?? '—'
}
