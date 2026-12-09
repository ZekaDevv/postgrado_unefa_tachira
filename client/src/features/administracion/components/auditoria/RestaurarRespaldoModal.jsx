import { useId, useRef } from 'react'
import { RotateCcw } from 'lucide-react'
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
        <h2
          id={titleId}
          className="font-serif text-xl font-semibold tracking-tight text-ink"
        >
          Confirmar Restauración
        </h2>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cancelar restauración"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5 text-sm">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Archivo
              </p>
              <p className="mt-1 font-mono text-xs font-semibold text-ink">
                {candidate.fileName}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Tipo de Respaldo
              </p>
              <p className="mt-1 text-xs font-semibold text-ink">
                {candidate.metadata.alcance}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Responsable
              </p>
              <p className="mt-1 font-mono text-xs text-ink">
                @{candidate.metadata.generatedBy}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Conjuntos de Datos
              </p>
              <p className="mt-1 font-mono text-xs font-semibold text-ink tabular-nums">
                {candidate.metadata.keys.length} conjuntos
              </p>
            </div>
          </div>
        </div>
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
