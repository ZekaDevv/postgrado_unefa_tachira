import { getFormattedLongDate, triggerBlobDownload } from '../../../utils/fileDownload'
import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../utils/personFormatters'
import {
  formatEstadoCierreFormal,
  formatVeredictoFormal,
  getJuradoDefensaDetalle,
} from '../hooks/useDefensasVeredictosView'
import {
  formatEtapaFormal,
  getJuradoDetalle,
  getPlazoResumen,
} from '../hooks/useEntrevistasRevisionesView'

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function formatJuradoPlano(expediente) {
  const det = getJuradoDetalle(expediente)
  if (!det.designado) return 'Sin jurado designado'
  const partes = [`Presidente: ${det.presidente.nombre}${det.presidente.esExterno ? ' (Externo)' : ''}`]
  if (det.principales.length > 0) {
    partes.push(
      `Principales: ${det.principales.map((m) => (m.esExterno ? `${m.nombre} (Externo)` : m.nombre)).join(', ')}`,
    )
  }
  partes.push(`Suplentes: ${det.suplentesTexto}`)
  return partes.join(' | ')
}

export const EXPORT_CONFIG_POR_VISTA = {
  proyectos: {
    titulo: 'Listado de Proyectos y Líneas de Investigación',
    filePrefix: 'investigacion-proyectos-lineas',
    columns: [
      { id: 'cedula', label: 'Cédula', defaultChecked: true, extract: (e) => e.participante?.cedula || '—' },
      { id: 'participante', label: 'Participante', defaultChecked: true, extract: (e) => getApellidosYNombres(e.participante) },
      { id: 'programa', label: 'Programa Académico', defaultChecked: true, extract: (e) => e.programa },
      { id: 'linea', label: 'Línea de Investigación', defaultChecked: false, extract: (e) => e.lineaInvestigacion },
      { id: 'titulo', label: 'Título de la Investigación', defaultChecked: true, extract: (e) => e.titulo },
      { id: 'tutor', label: 'Tutor Académico', defaultChecked: true, extract: (e) => (e.tutor ? getNombreCompleto(e.tutor) : 'Sin tutor asignado') },
      { id: 'estado', label: 'Estado del Proyecto', defaultChecked: true, extract: (e) => e.estado },
    ],
  },
  revisiones: {
    titulo: 'Listado de Entrevistas y Revisiones',
    filePrefix: 'investigacion-entrevistas-revisiones',
    columns: [
      { id: 'cedula', label: 'Cédula', defaultChecked: true, extract: (e) => e.participante?.cedula || '—' },
      { id: 'participante', label: 'Participante', defaultChecked: true, extract: (e) => getApellidosYNombres(e.participante) },
      { id: 'programa', label: 'Programa Académico', defaultChecked: true, extract: (e) => e.programa },
      { id: 'titulo', label: 'Título de la Investigación', defaultChecked: true, extract: (e) => e.titulo },
      { id: 'tutor', label: 'Tutor', defaultChecked: true, extract: (e) => (e.tutor ? `${e.tutor.gradoAcademico} · ${getNombreCompleto(e.tutor)}` : 'Sin tutor asignado') },
      { id: 'jurado', label: 'Jurado Evaluador', defaultChecked: true, extract: formatJuradoPlano },
      { id: 'etapa', label: 'Etapa del Trámite', defaultChecked: true, extract: (e) => formatEtapaFormal(e.estado) },
      { id: 'plazo', label: 'Plazo Reglamentario', defaultChecked: true, extract: (e) => getPlazoResumen(e).texto },
    ],
  },
  defensas: {
    titulo: 'Listado de Defensas y Veredictos',
    filePrefix: 'investigacion-defensas-veredictos',
    columns: [
      { id: 'cedula', label: 'Cédula', defaultChecked: true, extract: (e) => e.participante?.cedula || '—' },
      { id: 'participante', label: 'Participante', defaultChecked: true, extract: (e) => getApellidosYNombres(e.participante) },
      { id: 'programa', label: 'Programa Académico', defaultChecked: true, extract: (e) => e.programa },
      { id: 'titulo', label: 'Título de la Investigación', defaultChecked: true, extract: (e) => e.titulo },
      {
        id: 'jurado',
        label: 'Jurado Evaluador',
        defaultChecked: true,
        extract: (e) => {
          const j = getJuradoDefensaDetalle(e)
          return [`Presidente: ${j.presidente}`, `Tutor: ${j.tutor}`, ...j.principales.map((p) => `Principal: ${p}`)].filter(Boolean).join(' | ')
        },
      },
      {
        id: 'fechaLugar',
        label: 'Fecha y Lugar',
        defaultChecked: true,
        extract: (e) => (e.estado === 'Apto para Defensa' || !e.defensa?.fecha ? 'Pendiente por programar' : `${e.defensa.fecha}${e.defensa.hora ? ` ${e.defensa.hora}` : ''} — ${e.defensa.lugar}`),
      },
      {
        id: 'veredicto',
        label: 'Calificación y Veredicto',
        defaultChecked: true,
        extract: (e) => {
          const v = formatVeredictoFormal(e.veredicto)
          return v.evaluado ? `${v.calificacionTexto} (${v.veredictoTexto})` : v.veredictoTexto
        },
      },
      { id: 'estado', label: 'Estado del Cierre', defaultChecked: true, extract: (e) => formatEstadoCierreFormal(e.estado) },
    ],
  },
}

export function downloadPlainTextReport({ filename, titulo, columns, rows }) {
  const fecha = getFormattedLongDate()
  const lines = [
    'Coordinación de Investigación y Postgrado — UNEFA Núcleo Táchira',
    titulo,
    `Fecha de emisión: ${fecha}`,
    `Total de registros: ${rows.length}`,
    '',
  ]

  rows.forEach((row, index) => {
    lines.push(`Registro ${index + 1}`)
    columns.forEach((col, colIdx) => {
      lines.push(`${col.label}: ${row[colIdx] ?? '—'}`)
    })
    lines.push('')
  })

  const blob = new Blob([lines.join('\r\n')], { type: 'text/plain;charset=utf-8;' })
  const finalName = filename.endsWith('.txt') ? filename : `${filename}.txt`
  triggerBlobDownload(blob, finalName)
}

export function openCleanPrintTableReport({ titulo, columns, rows }) {
  const fecha = getFormattedLongDate()
  const headersHtml = columns.map((col) => `<th>${escapeHtml(col.label)}</th>`).join('')
  const bodyHtml = rows
    .map(
      (row) =>
        `<tr>${row.map((val) => `<td>${escapeHtml(val ?? '—')}</td>`).join('')}</tr>`,
    )
    .join('')

  const win = window.open('', '_blank', 'noopener,noreferrer')
  if (!win) return

  win.document.write(`<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(titulo)}</title>
    <style>
      body { font-family: Inter, Arial, sans-serif; color: #0f172a; margin: 0; padding: 14mm; font-size: 10pt; }
      header { border-bottom: 1.5px solid #0f172a; padding-bottom: 8px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: flex-end; }
      h1 { font-size: 13pt; margin: 0; }
      p { margin: 2px 0 0; font-size: 9pt; color: #334155; }
      table { width: 100%; border-collapse: collapse; font-size: 8.5pt; }
      th { border-bottom: 1.5px solid #0f172a; background: #f1f5f9; text-align: left; padding: 6px; font-weight: 600; text-transform: uppercase; }
      td { border-bottom: 1px solid #cbd5e1; padding: 6px; vertical-align: top; }
      @media print { @page { size: landscape; margin: 0; } }
    </style>
  </head>
  <body>
    <header>
      <div>
        <h1>Coordinación de Investigación y Postgrado — UNEFA Núcleo Táchira</h1>
        <p>${escapeHtml(titulo)}</p>
      </div>
      <div style="text-align:right">
        <p><strong>Fecha:</strong> ${escapeHtml(fecha)}</p>
        <p><strong>Registros:</strong> ${rows.length}</p>
      </div>
    </header>
    <table>
      <thead><tr>${headersHtml}</tr></thead>
      <tbody>${bodyHtml}</tbody>
    </table>
  </body>
</html>`)
  win.document.close()
  win.focus()
  win.print()
}
