import { useId, useMemo, useRef, useState } from 'react'
import { FileSpreadsheet, FileText, Printer } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { openPrintTableReport } from '../../../../utils/printWindowReport'
import {
  downloadCsv,
  downloadXlsx,
} from '../../../../utils/spreadsheetExport'

export function ExportarParticipantesModal({
  isOpen,
  onClose,
  title,
  description,
  columnsConfig,
  registros = [],
  extractValue,
  filePrefix,
  sheetName,
  printTitle,
  printSubtitle,
  helperNote,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  const [selectedCols, setSelectedCols] = useState(() => {
    const initial = {}
    columnsConfig.forEach((col) => {
      initial[col.id] = col.defaultChecked
    })
    return initial
  })

  const activeColumns = useMemo(
    () => columnsConfig.filter((col) => selectedCols[col.id]),
    [columnsConfig, selectedCols],
  )

  const todayIso = new Date().toISOString().slice(0, 10)
  const canExport = registros.length > 0 && activeColumns.length > 0

  const toggleColumn = (id) => {
    setSelectedCols((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleAllColumns = () => {
    const allSelected = activeColumns.length === columnsConfig.length
    const next = {}
    columnsConfig.forEach((col) => {
      next[col.id] = !allSelected
    })
    setSelectedCols(next)
  }

  const handleExportExcel = () => {
    if (!canExport) return
    const rows = registros.map((item) =>
      activeColumns.map((col) => extractValue(item, col.id)),
    )
    downloadXlsx({
      filename: `${filePrefix}-${todayIso}.xlsx`,
      sheetName,
      columns: activeColumns,
      rows,
    })
    onClose()
  }

  const handleExportCsv = () => {
    if (!canExport) return
    const rows = registros.map((item) =>
      activeColumns.map((col) => {
        const val = extractValue(item, col.id)
        if (col.type === 'decimal' && typeof val === 'number') {
          return val.toFixed(2)
        }
        return val
      }),
    )
    downloadCsv({
      filename: `${filePrefix}-${todayIso}.csv`,
      headers: activeColumns.map((col) => col.label),
      rows,
    })
    onClose()
  }

  const handlePrintPdf = () => {
    if (!canExport) return
    const rows = registros.map((item) =>
      activeColumns.map((col) => extractValue(item, col.id)),
    )
    openPrintTableReport({
      title: printTitle,
      subtitle: printSubtitle,
      columns: activeColumns,
      rows,
    })
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="xl"
      className="max-h-[90dvh]"
    >
      <Modal.Header>
        <div>
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary tabular-nums">
            {description}
          </p>
        </div>
        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar ventana de exportación"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Columnas a incluir ({activeColumns.length}/{columnsConfig.length})
            </span>
            <button
              type="button"
              onClick={toggleAllColumns}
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

        {helperNote && (
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 px-3.5 py-2.5 text-xs text-ink-secondary">
            {helperNote}
          </div>
        )}
      </Modal.Body>

      <Modal.Footer className="gap-2">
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
      </Modal.Footer>
    </Modal>
  )
}
