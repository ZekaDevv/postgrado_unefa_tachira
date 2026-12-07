import { useId, useRef } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { ROL_LABELS } from '../../constants/administracionConstants'
import {
  AccionAuditoriaBadge,
  ResultadoAuditoriaBadge,
} from '../shared/AdministracionBadges'

export function AuditoriaDetalleModal({ evento, userMeta, onClose }) {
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
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id={titleId}
              className="font-serif text-xl font-semibold tracking-tight text-ink"
            >
              Registro de Auditoría · {evento.id}
            </h2>
            <ResultadoAuditoriaBadge resultado={evento.resultado} />
          </div>
          <p className="mt-0.5 font-mono text-xs text-ink-secondary tabular-nums">
            {evento.fechaHora}
          </p>
        </div>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cerrar detalle de auditoría"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3">
            <PersonAvatar
              src={userMeta?.fotoUrl}
              name={userMeta?.nombre || evento.usuario}
              variant="carnet"
              size="sm"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-ink">
                Usuario Responsable
              </p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-ink">
                @{evento.usuario}
              </p>
              <p className="mt-0.5 text-xs text-ink">
                {ROL_LABELS[evento.rol] ?? evento.rol}
              </p>
            </div>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3">
            <p className="text-xs font-medium text-ink-muted">Módulo y Acción</p>
            <p className="mt-1 text-sm font-medium text-ink">{evento.modulo}</p>
            <div className="mt-1.5">
              <AccionAuditoriaBadge accion={evento.accion} />
            </div>
          </div>
        </div>

        <div className="rounded-[var(--radius-md)] border border-edge p-3.5">
          <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Entidad Afectada
          </p>
          <p className="mt-1 text-sm font-semibold text-ink">{evento.entidad}</p>

          <p className="mt-3 text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Descripción del Movimiento
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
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
