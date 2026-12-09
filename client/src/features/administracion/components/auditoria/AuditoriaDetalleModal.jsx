import { useId, useRef } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { ROL_LABELS } from '../../constants/administracionConstants'
import { ResultadoAuditoriaBadge } from '../shared/AdministracionBadges'

export function AuditoriaDetalleModal({ evento, onClose }) {
  const titleId = useId()
  const closeRef = useRef(null)

  if (!evento) return null

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeRef}
      size="lg"
      className="max-h-[90dvh]"
    >
      <Modal.Header>
        <h2
          id={titleId}
          className="font-serif text-xl font-semibold tracking-tight text-ink"
        >
          Registro de Auditoría · {evento.id}
        </h2>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cerrar detalle de auditoría"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Fecha y Hora
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums">
              {evento.fechaHora}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Resultado
            </p>
            <div className="mt-1.5">
              <ResultadoAuditoriaBadge resultado={evento.resultado} />
            </div>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Usuario Responsable
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-ink">
              @{evento.usuario}
            </p>
            <p className="mt-0.5 text-xs text-ink-secondary">
              {ROL_LABELS[evento.rol] ?? evento.rol}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Módulo y Acción
            </p>
            <p className="mt-1 text-sm font-medium text-ink">{evento.modulo}</p>
            <p className="mt-0.5 text-xs text-ink-secondary">{evento.accion}</p>
          </div>
        </div>

        <div className="rounded-[var(--radius-md)] border border-edge p-3.5">
          <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Entidad Afectada
          </p>
          <p className="mt-1 text-sm font-semibold text-ink">{evento.entidad}</p>

          <p className="mt-3 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Detalle
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink">
            {evento.detalle}
          </p>
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="primary" size="md" onClick={onClose}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
