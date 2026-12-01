import { useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { getTodayIsoDate } from '../../../../utils/fileDownload'
import {
  EXPORT_CONFIG_POR_VISTA,
  downloadPlainTextReport,
  openCleanPrintTableReport,
} from '../../utils/investigacionExportConfigs'

export function ExportarInvestigacionModal({
  isOpen,
  onClose,
  vista,
  registros = [],
}) {
  const config =
    EXPORT_CONFIG_POR_VISTA[vista] ?? EXPORT_CONFIG_POR_VISTA.proyectos

  const [selectedIds, setSelectedIds] = useState(() =>
    config.columns.filter((c) => c.defaultChecked).map((c) => c.id),
  )

  if (!isOpen) return null

  const activeColumns = config.columns.filter((col) =>
    selectedIds.includes(col.id),
  )

  const toggleColumn = (colId) => {
    setSelectedIds((prev) =>
      prev.includes(colId)
        ? prev.filter((id) => id !== colId)
        : [...prev, colId],
    )
  }

  const buildRows = () =>
    registros.map((reg) => activeColumns.map((col) => col.extract(reg)))

  const handleExportTxt = () => {
    if (activeColumns.length === 0) return
    downloadPlainTextReport({
      filename: `${config.filePrefix}-${getTodayIsoDate()}.txt`,
      titulo: config.titulo,
      columns: activeColumns,
      rows: buildRows(),
    })
    onClose()
  }

  const handleExportPdfPrint = () => {
    if (activeColumns.length === 0) return
    openCleanPrintTableReport({
      titulo: config.titulo,
      columns: activeColumns,
      rows: buildRows(),
    })
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      ariaLabelledBy="exportar-investigacion-title"
    >
      <Modal.Header>
        <div>
          <h2
            id="exportar-investigacion-title"
            className="font-serif text-xl font-semibold text-ink"
          >
            Exportar Listado
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary tabular-nums">
            {config.titulo} · {registros.length} registro(s)
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Columnas a Incluir
            </p>
            <button
              type="button"
              onClick={() =>
                setSelectedIds(config.columns.map((col) => col.id))
              }
              className="text-xs font-medium text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
            >
              Seleccionar todas
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {config.columns.map((col) => (
              <label
                key={col.id}
                className="flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-edge bg-surface px-3 py-2 text-xs text-ink"
              >
                <input
                  type="checkbox"
                  checked={selectedIds.includes(col.id)}
                  onChange={() => toggleColumn(col.id)}
                  className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
                />
                <span>{col.label}</span>
              </label>
            ))}
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={activeColumns.length === 0 || registros.length === 0}
          onClick={handleExportTxt}
        >
          Texto Plano (.txt)
        </Button>
        <Button
          type="button"
          variant="primary"
          disabled={activeColumns.length === 0 || registros.length === 0}
          onClick={handleExportPdfPrint}
        >
          PDF / Impresión Limpia
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
