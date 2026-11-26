import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { FileSpreadsheet, FileText, Printer, X } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { downloadCsv, downloadXlsx } from './exportExcel'
import { getApellidosYNombres } from './useParticipantes'

const MOVIMIENTOS_COLUMNS = [
  { id: 'movId', label: 'Código', width: 12, defaultChecked: true },
  { id: 'fecha', label: 'Fecha Solicitud', width: 15, defaultChecked: true },
  { id: 'cedula', label: 'Cédula', width: 15, defaultChecked: true },
  {
    id: 'participante',
    label: 'Participante',
    width: 30,
    defaultChecked: true,
  },
  { id: 'programa', label: 'Programa', width: 32, defaultChecked: true },
  { id: 'tipo', label: 'Tipo Movimiento', width: 24, defaultChecked: true },
  { id: 'detalle', label: 'Causal / Destino', width: 28, defaultChecked: true },
  { id: 'periodo', label: 'Período', width: 12, defaultChecked: true },
  { id: 'estado', label: 'Estado', width: 14, defaultChecked: true },
  { id: 'motivo', label: 'Motivo', width: 38, defaultChecked: false },
  { id: 'resolucion', label: 'Resolución', width: 38, defaultChecked: true },
]

const EGRESO_COLUMNS = [
  { id: 'expediente', label: 'Expediente', width: 16, defaultChecked: true },
  { id: 'cedula', label: 'Cédula', width: 15, defaultChecked: true },
  {
    id: 'participante',
    label: 'Participante',
    width: 30,
    defaultChecked: true,
  },
  { id: 'programa', label: 'Programa', width: 34, defaultChecked: true },
  { id: 'cohorte', label: 'Cohorte', width: 12, defaultChecked: true },
  { id: 'avanceUc', label: 'UC Aprobadas', width: 15, defaultChecked: true },
  {
    id: 'indice',
    label: 'Índice Académico',
    width: 16,
    type: 'decimal',
    defaultChecked: true,
  },
  { id: 'modalidad', label: 'Modalidad de Grado', width: 22, defaultChecked: true },
  { id: 'requisitos', label: 'Requisitos Grado', width: 18, defaultChecked: true },
  { id: 'fechaEgreso', label: 'Fecha Egreso', width: 15, defaultChecked: true },
  { id: 'condicion', label: 'Condición', width: 18, defaultChecked: true },
]

function extractMovimientoValue(row, colId) {
  const { participante, movimiento } = row
  switch (colId) {
    case 'movId':
      return movimiento.id
    case 'fecha':
      return movimiento.fechaSolicitud
    case 'cedula':
      return participante.cedula
    case 'participante':
      return getApellidosYNombres(participante)
    case 'programa':
      return participante.programa
    case 'tipo':
      return movimiento.tipo
    case 'detalle':
      return movimiento.causal || movimiento.programaDestino || '—'
    case 'periodo':
      return movimiento.periodo
    case 'estado':
      return movimiento.estado
    case 'motivo':
      return movimiento.motivo
    case 'resolucion':
      return movimiento.resolucion || 'Pendiente'
    default:
      return ''
  }
}

function extractEgresoValue(item, colId) {
  switch (colId) {
    case 'expediente':
      return item.expediente
    case 'cedula':
      return item.cedula
    case 'participante':
      return getApellidosYNombres(item)
    case 'programa':
      return item.programa
    case 'cohorte':
      return item.cohorte
    case 'avanceUc':
      return `${item.trayectoria.unidadesCreditoAprobadas} / ${item._programaCfg.ucMinimas} UC`
    case 'indice':
      return item.trayectoria.indiceAcademico > 0
        ? item.trayectoria.indiceAcademico
        : ''
    case 'modalidad':
      return item.egreso.modalidadGrado || 'Por definir'
    case 'requisitos':
      return `${item._reqGrado.completed} / ${item._reqGrado.total}`
    case 'fechaEgreso':
      return item.egreso.fechaEgreso || 'Pendiente'
    case 'condicion':
      return item.condicionAcademica
    default:
      return ''
  }
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function ExportarMovimientosEgresoModal({
  isOpen,
  onClose,
  mode = 'movimientos',
  registros = [],
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  const columnsConfig =
    mode === 'egreso' ? EGRESO_COLUMNS : MOVIMIENTOS_COLUMNS

  const [selectedCols, setSelectedCols] = useState(() => {
    const initial = {}
    columnsConfig.forEach((col) => {
      initial[col.id] = col.defaultChecked
    })
    return initial
  })

  useEffect(() => {
    if (!isOpen) return undefined
    previousFocusRef.current = document.activeElement
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus?.()
    }
  }, [isOpen, onClose])

  const activeColumns = useMemo(
    () => columnsConfig.filter((col) => selectedCols[col.id]),
    [columnsConfig, selectedCols],
  )

  if (!isOpen) return null

  const todayIso = new Date().toISOString().slice(0, 10)
  const canExport = registros.length > 0 && activeColumns.length > 0
  const isEgreso = mode === 'egreso'
  const extractor = isEgreso ? extractEgresoValue : extractMovimientoValue

  const toggleColumn = (id) => {
    setSelectedCols((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleExportExcel = () => {
    if (!canExport) return
    const rows = registros.map((item) =>
      activeColumns.map((col) => extractor(item, col.id)),
    )
    downloadXlsx({
      filename: `${isEgreso ? 'egreso-grado' : 'movimientos-academicos'}-${todayIso}.xlsx`,
      sheetName: isEgreso ? 'Egreso y Grado' : 'Movimientos Académicos',
      columns: activeColumns,
      rows,
    })
    onClose()
  }

  const handleExportCsv = () => {
    if (!canExport) return
    const rows = registros.map((item) =>
      activeColumns.map((col) => {
        const val = extractor(item, col.id)
        if (col.type === 'decimal' && typeof val === 'number') {
          return val.toFixed(2)
        }
        return val
      }),
    )
    downloadCsv({
      filename: `${isEgreso ? 'egreso-grado' : 'movimientos-academicos'}-${todayIso}.csv`,
      headers: activeColumns.map((col) => col.label),
      rows,
    })
    onClose()
  }

  const handlePrintPdf = () => {
    if (!canExport) return
    const fechaLegible = new Intl.DateTimeFormat('es-VE', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date())

    const headerHtml = activeColumns
      .map((col) => `<th>${escapeHtml(col.label)}</th>`)
      .join('')
    const bodyHtml = registros
      .map((item) => {
        const cells = activeColumns
          .map((col) => {
            const val = extractor(item, col.id)
            const display =
              col.type === 'decimal' && typeof val === 'number'
                ? val.toFixed(2)
                : val
            return `<td>${escapeHtml(display === '' ? '—' : display)}</td>`
          })
          .join('')
        return `<tr>${cells}</tr>`
      })
      .join('')

    const printWindow = window.open('', '_blank', 'noopener,noreferrer')
    if (!printWindow) return

    printWindow.document.write(`<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>Reporte de ${isEgreso ? 'Egreso y Grado' : 'Movimientos Académicos'} — UNEFA Táchira</title>
    <style>
      body { font-family: Arial, sans-serif; color: #0f172a; margin: 24px; font-size: 11px; }
      header { border-bottom: 2px solid #1e3a5f; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-end; }
      h1 { font-size: 16px; margin: 0; color: #1e3a5f; }
      p { margin: 2px 0 0; color: #475569; font-size: 10px; }
      table { width: 100%; border-collapse: collapse; }
      th { background: #1e3a5f; color: #ffffff; text-align: left; padding: 6px 8px; font-size: 10px; text-transform: uppercase; }
      td { border-bottom: 1px solid #e2e8f0; padding: 6px 8px; vertical-align: top; }
      tr:nth-child(even) td { background: #f8fafc; }
      @media print { @page { size: landscape; margin: 12mm; } }
    </style>
  </head>
  <body>
    <header>
      <div>
        <h1>Coordinación de Postgrado — UNEFA Núcleo Táchira</h1>
        <p>Reporte de ${isEgreso ? 'Candidatos a Grado y Egresados' : 'Movimientos Académicos'}</p>
      </div>
      <div style="text-align:right">
        <p><strong>Fecha:</strong> ${escapeHtml(fechaLegible)}</p>
        <p><strong>Registros:</strong> ${registros.length}</p>
      </div>
    </header>
    <table>
      <thead><tr>${headerHtml}</tr></thead>
      <tbody>${bodyHtml}</tbody>
    </table>
  </body>
</html>`)
    printWindow.document.close()
    printWindow.focus()
    printWindow.print()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg">
        <div className="flex items-start justify-between gap-4 border-b border-edge px-6 py-4">
          <div>
            <h2
              id={titleId}
              className="font-serif text-xl font-semibold tracking-tight text-ink"
            >
              Exportar {isEgreso ? 'Egreso y Grado' : 'Movimientos Académicos'}
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary tabular-nums">
              Se exportarán <strong className="text-ink">{registros.length}</strong>{' '}
              registros de la pestaña actual.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de exportación"
            className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Columnas a incluir ({activeColumns.length}/
                {columnsConfig.length})
              </span>
              <button
                type="button"
                onClick={() => {
                  const allSelected =
                    activeColumns.length === columnsConfig.length
                  const next = {}
                  columnsConfig.forEach((col) => {
                    next[col.id] = !allSelected
                  })
                  setSelectedCols(next)
                }}
                className="text-xs font-medium text-accent hover:text-accent-hover"
              >
                {activeColumns.length === columnsConfig.length
                  ? 'Desmarcar todas'
                  : 'Seleccionar todas'}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {columnsConfig.map((col) => (
                <label
                  key={col.id}
                  className="flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3 py-2 text-sm text-ink transition-colors hover:bg-surface-subtle"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(selectedCols[col.id])}
                    onChange={() => toggleColumn(col.id)}
                    className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
                  />
                  <span>{col.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-edge bg-surface-subtle/40 px-6 py-3.5">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            variant="secondary"
            size="md"
            disabled={!canExport}
            onClick={handleExportCsv}
          >
            <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>CSV</span>
          </Button>
          <Button
            variant="secondary"
            size="md"
            disabled={!canExport}
            onClick={handlePrintPdf}
          >
            <Printer size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>PDF / Imprimir</span>
          </Button>
          <Button
            variant="primary"
            size="md"
            disabled={!canExport}
            onClick={handleExportExcel}
          >
            <FileSpreadsheet size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>Excel (.xlsx)</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
