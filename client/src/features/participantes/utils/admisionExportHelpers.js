import {
  getFormattedLongDate,
  getTodayIsoDate,
  triggerBlobDownload,
} from '../../../utils/fileDownload'
import {
  ADMISION_EXPORT_COLUMNS,
  extractAdmisionColumnValue,
} from './participantesExportConfigs'

export function exportAdmisionAsTxt(registros, columnas, programaLabel = '') {
  const activeCols = ADMISION_EXPORT_COLUMNS.filter((col) => columnas[col.id])
  const fechaEmision = getFormattedLongDate()

  const headerLines = [
    'UNIVERSIDAD NACIONAL EXPERIMENTAL POLITÉCNICA DE LA FUERZA ARMADA NACIONAL BOLIVARIANA',
    'UNEFA — NÚCLEO TÁCHIRA · COORDINACIÓN DE INVESTIGACIÓN Y POSTGRADO',
    'LISTADO DE ADMISIÓN E INGRESO',
    ...(programaLabel ? [`Programa: ${programaLabel}`] : []),
    `Fecha de emisión: ${fechaEmision} · Total de registros: ${registros.length}`,
    '='.repeat(90),
  ]

  const bodyLines = registros.map((item, index) => {
    const campos = activeCols.map((col) => {
      const raw = extractAdmisionColumnValue(item, col.id)
      const formatted =
        raw === '' || raw === null || raw === undefined
          ? 'Pendiente'
          : col.id === 'baremo'
            ? `${raw} pts`
            : String(raw)
      return `${col.label}: ${formatted}`
    })
    return `${index + 1}. ${campos.join(' | ')}`
  })

  const contenido = [...headerLines, ...bodyLines].join('\r\n')
  const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' })
  triggerBlobDownload(blob, `admision_ingreso_${getTodayIsoDate()}.txt`)
}
