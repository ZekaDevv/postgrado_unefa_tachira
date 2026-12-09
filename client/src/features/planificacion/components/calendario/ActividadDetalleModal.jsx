import { useId, useRef, useState } from 'react'
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Pencil,
  UserCheck,
} from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { Textarea } from '../../../../components/ui/Textarea'
import { getEffectiveActividadEstado } from '../../utils/planificacionSelectors'
import {
  CategoriaActividadBadge,
  EstadoActividadBadge,
} from '../shared/PlanificacionBadges'

export function ActividadDetalleModal({
  actividad,
  onClose,
  onEdit,
  onCambiarEstado,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const [evidencia, setEvidencia] = useState(() => actividad?.evidencia ?? '')

  if (!actividad) return null

  const estadoEfectivo = getEffectiveActividadEstado(actividad)
  const isCumplida = estadoEfectivo === 'Cumplida'
  const fechaLabel =
    actividad.fechaFin && actividad.fechaFin !== actividad.fechaInicio
      ? `${actividad.fechaInicio} a ${actividad.fechaFin}`
      : actividad.fechaInicio

  const handleEstado = (nuevoEstado) => {
    onCambiarEstado(actividad.id, nuevoEstado, evidencia.trim())
    onClose()
  }

  return (
    <Modal
      isOpen={Boolean(actividad)}
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="2xl"
    >
      <Modal.Header>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span className="font-mono font-medium text-ink tabular-nums">
              {actividad.id}
            </span>
            <span aria-hidden="true">·</span>
            <CategoriaActividadBadge categoria={actividad.categoria} />
            <EstadoActividadBadge estado={estadoEfectivo} />
          </div>

          <h2
            id={titleId}
            className="mt-1.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {actividad.titulo}
          </h2>

          <p className="mt-0.5 text-xs text-ink-secondary tabular-nums">
            {actividad.programa} · Período {actividad.periodo}
          </p>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar detalle de actividad"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div className="flex items-center gap-4 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-4">
          <PersonAvatar
            src={actividad.responsableFotoUrl}
            name={actividad.responsable}
            variant="carnet"
            size="md"
          />
          <div className="min-w-0 flex-1 space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink uppercase">
              <UserCheck size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Persona Responsable</span>
            </p>
            <p className="text-base font-semibold text-ink">
              {actividad.responsable}
            </p>
            {actividad.responsableCargo && (
              <p className="text-xs text-ink">{actividad.responsableCargo}</p>
            )}
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-3 rounded-[var(--radius-lg)] border border-edge p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
              <Calendar size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Fecha y hora</span>
            </dt>
            <dd className="mt-1 font-mono text-xs font-medium text-ink tabular-nums">
              {fechaLabel}
              {actividad.hora ? ` · ${actividad.hora}` : ''}
            </dd>
          </div>

          <div>
            <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
              <MapPin size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Lugar</span>
            </dt>
            <dd className="mt-1 text-xs font-medium text-ink">
              {actividad.lugar || 'Por definir'}
            </dd>
          </div>
        </dl>

        <section className="rounded-[var(--radius-lg)] border border-edge p-4">
          <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Descripción de la Actividad
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink">
            {actividad.descripcion || 'Sin descripción registrada.'}
          </p>
        </section>

        {!isCumplida ? (
          <section className="space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/40 p-4">
            <div>
              <Label htmlFor="act-evidencia" className="mb-1">
                Evidencia o referencia de ejecución (opcional al cerrar)
              </Label>
              <Textarea
                id="act-evidencia"
                rows={2}
                value={evidencia}
                onChange={(e) => setEvidencia(e.target.value)}
                placeholder="Ej. Acta de reunión, oficio de remisión o reporte consolidado..."
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2">
              {estadoEfectivo !== 'En Curso' && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleEstado('En Curso')}
                >
                  <Clock size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Marcar En Curso</span>
                </Button>
              )}
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleEstado('Cumplida')}
              >
                <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Marcar Cumplida</span>
              </Button>
            </div>
          </section>
        ) : (
          <section className="rounded-[var(--radius-lg)] border border-success-border bg-success-bg/60 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-success uppercase">
              <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Actividad Cumplida — Evidencia</span>
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink">
              {actividad.evidencia || 'Actividad cerrada sin referencia adicional.'}
            </p>
          </section>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" size="md" onClick={onClose}>
          Cerrar
        </Button>
        <Button variant="primary" size="md" onClick={() => onEdit(actividad)}>
          <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Editar Actividad</span>
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
