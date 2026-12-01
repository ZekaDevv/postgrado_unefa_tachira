import { useId, useRef } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'

export function RestaurarRespaldoModal({
  candidate,
  onClose,
  onConfirmRestore,
}) {
  const titleId = useId()
  const closeRef = useRef(null)

  if (!candidate) return null

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeRef}
      size="lg"
    >
      <Modal.Header>
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warning-bg text-warning">
            <AlertTriangle size={18} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <h2
              id={titleId}
              className="font-serif text-xl font-semibold tracking-tight text-ink"
            >
              Confirmar Restauración Controlada
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Esta operación sobrescribirá los registros locales incluidos en el archivo.
            </p>
          </div>
        </div>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cancelar restauración"
        />
      </Modal.Header>

      <Modal.Body className="space-y-3">
        <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5 text-sm">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-ink-muted">Archivo</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-ink">
                {candidate.fileName}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">Alcance</p>
              <p className="mt-0.5 text-xs font-semibold text-ink">
                {candidate.metadata.alcance}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">Generado por</p>
              <p className="mt-0.5 font-mono text-xs text-ink">
                @{candidate.metadata.generatedBy}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">
                Conjuntos de datos
              </p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-ink tabular-nums">
                {candidate.metadata.keys.length} módulos / catálogos
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs text-ink-secondary">
          Tras aplicar la restauración, el sistema recargará los catálogos desde el respaldo seleccionado y dejará constancia automática en el historial de auditoría.
        </p>
      </Modal.Body>

      <Modal.Footer className="gap-2">
        <Button variant="secondary" size="md" onClick={onClose}>
          Cancelar
        </Button>
        <Button variant="primary" size="md" onClick={onConfirmRestore}>
          <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Aplicar Restauración</span>
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
