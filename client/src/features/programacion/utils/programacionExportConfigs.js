import { formatDateVe } from './programacionFormHelpers'
import { formatHorarioLine } from './programacionSelectors'

export const OFERTA_EXPORT_COLUMNS = [
  { id: 'codigo', label: 'Código UC', width: 14, defaultChecked: true },
  { id: 'asignatura', label: 'Unidad Curricular', width: 34, defaultChecked: true },
  { id: 'seccion', label: 'Sección', width: 10, defaultChecked: true },
  { id: 'uc', label: 'UC', width: 8, type: 'number', defaultChecked: true },
  { id: 'programa', label: 'Programa', width: 32, defaultChecked: true },
  { id: 'cohorte', label: 'Cohorte / Término', width: 18, defaultChecked: true },
  { id: 'docente', label: 'Docente Asignado', width: 28, defaultChecked: true },
  { id: 'grado', label: 'Grado Docente', width: 16, defaultChecked: false },
  { id: 'horario', label: 'Horario y Aula', width: 32, defaultChecked: true },
  { id: 'cupo', label: 'Cupo Máx.', width: 12, type: 'number', defaultChecked: true },
  { id: 'estado', label: 'Estado', width: 14, defaultChecked: true },
  { id: 'alertas', label: 'Alertas', width: 34, defaultChecked: true },
]

export function extractOfertaColumnValue(item, colId) {
  switch (colId) {
    case 'codigo':
      return item.codigoAsignatura
    case 'asignatura':
      return item.nombreAsignatura
    case 'seccion':
      return item.seccion
    case 'uc':
      return item.unidadesCredito
    case 'programa':
      return item.programaNombre
    case 'cohorte':
      return `${item.codigoCohorte} · Término ${item.termino}`
    case 'docente':
      return item.docente?.nombreCompleto || '—'
    case 'grado':
      return (
        item._docenteLive?.gradoAcademico ||
        item.docente?.gradoAcademico ||
        '—'
      )
    case 'horario':
      return item.horarios?.length
        ? item.horarios.map(formatHorarioLine).join(' | ')
        : 'Sin horario asignado'
    case 'cupo':
      return item.cupoMaximo
    case 'estado':
      return item.estado
    case 'alertas':
      return item._alertas?.length
        ? item._alertas.map((a) => a.label).join(' · ')
        : 'Sin alertas'
    default:
      return ''
  }
}

export const COHORTES_EXPORT_COLUMNS = [
  { id: 'cohorte', label: 'Cohorte', width: 14, defaultChecked: true },
  { id: 'programa', label: 'Programa', width: 34, defaultChecked: true },
  { id: 'termino', label: 'Término', width: 10, type: 'number', defaultChecked: true },
  { id: 'apertura', label: 'Fecha Apertura', width: 16, defaultChecked: true },
  { id: 'cupo', label: 'Cupo Referencial', width: 16, type: 'number', defaultChecked: true },
  { id: 'secciones', label: 'Secciones en Oferta', width: 18, type: 'number', defaultChecked: true },
  { id: 'estado', label: 'Estado', width: 20, defaultChecked: true },
  { id: 'observaciones', label: 'Observaciones', width: 34, defaultChecked: false },
]

export function extractCohorteColumnValue(item, colId) {
  switch (colId) {
    case 'cohorte':
      return item.codigoCohorte
    case 'programa':
      return item.programaNombre
    case 'termino':
      return item.termino
    case 'apertura':
      return formatDateVe(item.fechaApertura)
    case 'cupo':
      return item.cupoReferencial
    case 'secciones':
      return item._seccionesCount ?? 0
    case 'estado':
      return item.estado
    case 'observaciones':
      return item.observaciones || '—'
    default:
      return ''
  }
}
