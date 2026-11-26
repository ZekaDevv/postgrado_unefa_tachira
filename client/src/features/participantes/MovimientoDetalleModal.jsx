import { useEffect, useId, useRef, useState } from 'react'
import { CheckCircle2, X, XCircle } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Label } from '../../components/ui/Label'
import {
  CondicionBadge,
  EstadoSolicitudBadge,
  TipoMovimientoBadge,
} from './ParticipanteBadges'
import { getApellidosYNombres } from './useParticipantes'

export function MovimientoDetalleModal({ item, onClose, onResolver }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  const [resolucion, setResolucion] = useState(
    () => item?.movimiento?.resolucion ?? '',
  )

  const isOpen = Boolean(item)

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

      <div className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg">
        <div className="flex items-start justify-between gap-4 border-b border-edge px-6 py-4.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="font-mono font-medium text-ink tabular-nums">
                {movimiento.id}
              </span>
              <span aria-hidden="true">·</span>
              <TipoMovimientoBadge tipo={movimiento.tipo} />
              <EstadoSolicitudBadge estado={movimiento.estado} />
            </div>

            <h2
              id={titleId}
              className="mt-1.5 font-serif text-xl font-semibold tracking-tight text-ink"
            >
              {getApellidosYNombres(participante)}
            </h2>

            <p className="mt-0.5 text-xs text-ink-secondary">
              {participante.programa} · Cohorte {participante.cohorte} ·{' '}
              <span className="font-mono tabular-nums">
                {participante.cedula}
              </span>
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle de movimiento"
            className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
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
                <textarea
                  id="mov-resolucion"
                  rows={3}
                  value={resolucion}
                  onChange={(e) => setResolucion(e.target.value)}
                  placeholder="Indica el dictamen, plan de nivelación o decisión tomada..."
                  className="w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 py-2 text-sm text-ink shadow-xs transition-colors duration-150 placeholder:text-ink-muted focus-visible:border-accent"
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
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-edge bg-surface-subtle/40 px-6 py-3.5">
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
                <CheckCircle2
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Aprobar Solicitud</span>
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
