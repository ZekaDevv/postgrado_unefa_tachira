import { useId, useRef, useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { Textarea } from '../../../../components/ui/Textarea'
import { getApellidosYNombres } from '../../utils/participantesSelectors'
import {
  CondicionBadge,
  EstadoSolicitudBadge,
  TipoMovimientoBadge,
} from '../shared/ParticipanteBadges'

export function MovimientoDetalleModal({ item, onClose, onResolver }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const [resolucion, setResolucion] = useState(
    () => item?.movimiento?.resolucion ?? '',
  )

  if (!item) return null

  const { participante, movimiento } = item
  const isPendiente = movimiento.estado === 'Pendiente'

  const handleDecision = (nuevoEstado) => {
    onResolver(
      participante.id,
      movimiento.id,
      nuevoEstado,
      resolucion.trim() ||
        (nuevoEstado === 'Aprobado'
          ? 'Solicitud aprobada por la instancia competente.'
          : 'Solicitud rechazada tras revisión del expediente.'),
    )
    onClose()
  }

  return (
    <Modal
      isOpen={Boolean(item)}
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="2xl"
      className="max-h-[90dvh]"
    >
      <Modal.Header className="items-start py-5">
        <div className="flex min-w-0 items-start gap-4">
          <PersonAvatar
            src={participante.fotoUrl}
            name={`${participante.nombres} ${participante.apellidos}`}
            variant="carnet"
            size="lg"
          />
          <div className="min-w-0 space-y-1.5">
            <h2
              id={titleId}
              className="font-serif text-xl font-semibold tracking-tight text-ink"
            >
              {getApellidosYNombres(participante)}
            </h2>
            <p className="font-mono text-xs text-ink tabular-nums">
              {movimiento.id} · {participante.cedula}
            </p>
            <p className="text-sm font-medium text-ink">
              {participante.programa} · Cohorte {participante.cohorte}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <TipoMovimientoBadge tipo={movimiento.tipo} />
              <EstadoSolicitudBadge estado={movimiento.estado} />
            </div>
          </div>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar detalle de movimiento"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <dl className="grid grid-cols-2 gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-ink-muted">Fecha de solicitud</dt>
            <dd className="mt-0.5 font-mono text-xs font-medium text-ink tabular-nums">
              {movimiento.fechaSolicitud || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Período</dt>
            <dd className="mt-0.5 font-mono text-xs font-medium text-ink tabular-nums">
              {movimiento.periodo || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Condición actual</dt>
            <dd className="mt-0.5">
              <CondicionBadge condicion={participante.condicionAcademica} />
            </dd>
          </div>

          {movimiento.causal && (
            <div className="col-span-2 sm:col-span-3">
              <dt className="text-xs text-ink-muted">Causal de retiro</dt>
              <dd className="mt-0.5 text-sm font-medium text-ink">
                {movimiento.causal}
              </dd>
            </div>
          )}

          {movimiento.programaDestino && (
            <div className="col-span-2 sm:col-span-3">
              <dt className="text-xs text-ink-muted">Programa de destino</dt>
              <dd className="mt-0.5 text-sm font-medium text-accent">
                {movimiento.programaDestino}
              </dd>
            </div>
          )}
        </dl>

        <section className="rounded-[var(--radius-lg)] border border-edge p-4">
          <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Exposición de Motivos
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink">
            {movimiento.motivo || 'Sin descripción registrada.'}
          </p>
        </section>

        {isPendiente ? (
          <section className="space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/40 p-4">
            <div>
              <Label htmlFor="mov-resolucion" className="mb-1">
                Nota de resolución / acuerdo
              </Label>
              <Textarea
                id="mov-resolucion"
                rows={3}
                value={resolucion}
                onChange={(e) => setResolucion(e.target.value)}
                placeholder="Indica el dictamen, plan de nivelación o decisión tomada..."
              />
              <p className="mt-1 text-xs text-ink-muted">
                Al aprobar un retiro, suspensión, reingreso o cambio de
                programa, la condición y el expediente del participante se
                actualizan automáticamente.
              </p>
            </div>
          </section>
        ) : (
          <section className="rounded-[var(--radius-lg)] border border-edge p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Resolución Registrada
              </h3>
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                {movimiento.fechaResolucion ?? '—'}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">
              {movimiento.resolucion || 'Sin nota de resolución.'}
            </p>
          </section>
        )}
      </Modal.Body>

      <Modal.Footer className="gap-2">
        <Button variant="secondary" size="md" onClick={onClose}>
          Cerrar
        </Button>
        {isPendiente && (
          <>
            <Button
              variant="secondary"
              size="md"
              onClick={() => handleDecision('Rechazado')}
              className="text-danger hover:bg-danger-bg"
            >
              <XCircle size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Rechazar</span>
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => handleDecision('Aprobado')}
            >
              <CheckCircle2 size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Aprobar Solicitud</span>
            </Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  )
}
