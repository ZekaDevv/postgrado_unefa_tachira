import { FileSpreadsheet, FileText, Printer } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { exportResumenEjecutivo } from '../../utils/resumenExport'

export function ExportarResumenModal({
  isOpen,
  onClose,
  programasDistribucion,
  nivelFilter,
}) {
  const handleExport = (formato) => {
    exportResumenEjecutivo(formato, { programasDistribucion, nivelFilter })
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy="export-resumen-title"
      size="md"
    >
      <Modal.Header>
        <div>
          <h2
            id="export-resumen-title"
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            Exportar Resumen Ejecutivo
          </h2>
          <p className="mt-1 text-xs text-ink-secondary">
            Consolidado institucional por programa académico ({nivelFilter})
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <Modal.Body className="space-y-3">
        <button
          type="button"
          onClick={() => handleExport('xlsx')}
          className="flex w-full items-center gap-3 rounded-[var(--radius-md)] border border-edge bg-surface p-3.5 text-left transition-colors hover:border-accent hover:bg-surface-subtle/60"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-success-bg text-success">
            <FileSpreadsheet size={18} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">
              Hoja de cálculo Excel (.xlsx)
            </p>
            <p className="text-xs text-ink-secondary">
              Tabla formateada con participantes activos e investigaciones por
              programa
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleExport('csv')}
          className="flex w-full items-center gap-3 rounded-[var(--radius-md)] border border-edge bg-surface p-3.5 text-left transition-colors hover:border-accent hover:bg-surface-subtle/60"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-info-bg text-info">
            <FileText size={18} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">
              Archivo separado por punto y coma (.csv)
            </p>
            <p className="text-xs text-ink-secondary">
              Compatible con herramientas estadísticas y reportes externos
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleExport('print')}
          className="flex w-full items-center gap-3 rounded-[var(--radius-md)] border border-edge bg-surface p-3.5 text-left transition-colors hover:border-accent hover:bg-surface-subtle/60"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-brand-subtle text-brand">
            <Printer size={18} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">
              Imprimir / Guardar PDF institucional
            </p>
            <p className="text-xs text-ink-secondary">
              Vista horizontal oficial para consejo técnico de postgrado
            </p>
          </div>
        </button>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" size="sm" onClick={onClose}>
          Cancelar
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
