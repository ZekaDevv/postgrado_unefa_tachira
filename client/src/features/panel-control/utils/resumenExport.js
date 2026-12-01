import { openPrintTableReport } from '../../../utils/printWindowReport'
import { downloadCsv, downloadXlsx } from '../../../utils/spreadsheetExport'

const EXPORT_COLUMNS = [
  { id: 'programa', label: 'Programa de Postgrado', type: 'text', width: 42 },
  { id: 'nivel', label: 'Nivel', type: 'text', width: 14 },
  {
    id: 'participantesActivos',
    label: 'Participantes Activos',
    type: 'number',
    width: 22,
  },
  {
    id: 'trabajosInvestigacion',
    label: 'Investigaciones en Curso',
    type: 'number',
    width: 24,
  },
]

function buildRows(programasDistribucion) {
  return programasDistribucion.map((row) => [
    row.nombre,
    row.nivel,
    row.participantesActivos,
    row.trabajosInvestigacion,
  ])
}

export function exportResumenEjecutivo(
  formato,
  { programasDistribucion, nivelFilter },
) {
  const rows = buildRows(programasDistribucion)
  const fechaSlug = new Date().toISOString().slice(0, 10)
  const filename = `resumen_ejecutivo_postgrado_${fechaSlug}`

  if (formato === 'xlsx') {
    downloadXlsx({
      filename,
      sheetName: 'Resumen Ejecutivo',
      columns: EXPORT_COLUMNS,
      rows,
    })
    return
  }

  if (formato === 'csv') {
    downloadCsv({
      filename,
      headers: EXPORT_COLUMNS.map((c) => c.label),
      rows,
    })
    return
  }

  openPrintTableReport({
    title: 'Resumen Ejecutivo — Postgrado UNEFA Táchira',
    subtitle: `Consolidado por programa (Filtro: ${nivelFilter})`,
    columns: EXPORT_COLUMNS,
    rows,
  })
}
