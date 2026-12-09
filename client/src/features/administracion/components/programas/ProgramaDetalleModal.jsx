import { useId, useRef } from 'react'
import { Pencil } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { formatShortDate } from '../../utils/administracionNormalizer'
import { EstadoActivoBadge } from '../shared/AdministracionBadges'

export function ProgramaDetalleModal({ programa, onClose, onEdit }) {
  const titleId = useId()
  const closeRef = useRef(null)

  if (!programa) return null

  const vigenciaTexto =
    programa.vigenciaInicio || programa.vigenciaFin
      ? `${formatShortDate(programa.vigenciaInicio)} — ${formatShortDate(programa.vigenciaFin)}`
      : 'Sin vigencia registrada'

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
        <div className="min-w-0">
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {programa.nombre}
          </h2>
        </div>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cerrar ficha del programa"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Código Oficial
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-ink">
              {programa.codigo}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Nivel y Estado
            </p>
            <div className="mt-1 flex items-center gap-3 text-sm text-ink">
              <span className="font-medium">{programa.nivel}</span>
              <EstadoActivoBadge activo={programa.estado === 'Activo'} />
            </div>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Plan de Estudios
            </p>
            <p className="mt-1 text-sm font-medium text-ink">
              {programa.versionPlan || '—'}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Duración y Créditos
            </p>
            <p className="mt-1 text-sm font-medium text-ink tabular-nums">
              {programa.permanenciaMaxAnios} años · {programa.ucMinimas}{' '}
              unidades de crédito mínimas
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Coordinador Designado
            </p>
            <p className="mt-1 text-sm font-medium text-ink">
              {programa.coordinador || 'Por designar'}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Vigencia de Designación
            </p>
            <p className="mt-1 text-sm text-ink tabular-nums">{vigenciaTexto}</p>
          </div>
        </div>

        {programa.observaciones && (
          <div className="rounded-[var(--radius-md)] border border-edge p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Observaciones
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">
              {programa.observaciones}
            </p>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer className="gap-2">
        <Button variant="secondary" size="md" onClick={onClose}>
          Cerrar
        </Button>
        <Button variant="primary" size="md" onClick={() => onEdit(programa)}>
          <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Editar Programa</span>
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
