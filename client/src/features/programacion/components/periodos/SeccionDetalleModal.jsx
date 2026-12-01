import { useId, useRef } from 'react'
import {
  AlertTriangle,
  BookOpen,
  CalendarClock,
  GraduationCap,
  Pencil,
} from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { formatHorarioLine } from '../../utils/programacionSelectors'
import { AlertaSeccionBadge, EstadoSeccionBadge } from './ProgramacionBadges'

export function SeccionDetalleModal({ seccion, onClose, onEdit }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  if (!seccion) return null

  const gradoEfectivo =
    seccion._docenteLive?.gradoAcademico || seccion.docente?.gradoAcademico

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="2xl"
    >
      <Modal.Header className="py-4.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span className="font-mono font-semibold text-ink tabular-nums">
              {seccion.codigoAsignatura}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Sección {seccion.seccion}
            </span>
            <span aria-hidden="true">·</span>
            <EstadoSeccionBadge estado={seccion.estado} />
          </div>

          <h2
            id={titleId}
            className="mt-1.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {seccion.nombreAsignatura}
          </h2>

          <p className="mt-0.5 text-sm text-ink-secondary">
            {seccion.programaNombre}{' '}
            <span className="text-ink-muted tabular-nums">
              · Cohorte {seccion.codigoCohorte} · Término {seccion.termino}
            </span>
          </p>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar detalle de sección"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">Unidades Créd.</p>
            <p className="mt-1 text-lg font-bold text-ink tabular-nums">
              {seccion.unidadesCredito} UC
            </p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">Cupo Máximo</p>
            <p className="mt-1 text-lg font-bold text-ink tabular-nums">
              {seccion.cupoMaximo}
            </p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">Día de Clases</p>
            <p className="mt-1 text-sm font-semibold text-ink">Sábados</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-[var(--radius-lg)] border border-edge p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <GraduationCap
                size={14}
                strokeWidth={1.75}
                className="text-accent"
              />
              <span>Docente y Comité Académico</span>
            </h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Docente asignado</dt>
                <dd className="text-right font-medium text-ink">
                  {seccion._docenteLive?.nombreCompleto ||
                    seccion.docente?.nombreCompleto ||
                    '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Grado académico</dt>
                <dd className="font-medium text-ink">{gradoEfectivo || '—'}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Propuesto por Comité</dt>
                <dd className="font-medium text-ink">
                  {seccion.docente?.propuestoPorComite ? 'Sí' : 'No'}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-[var(--radius-lg)] border border-edge p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <CalendarClock
                size={14}
                strokeWidth={1.75}
                className="text-accent"
              />
              <span>Horarios y Aulas</span>
            </h3>
            {seccion.horarios?.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm tabular-nums">
                {seccion.horarios.map((bloque, idx) => (
                  <li
                    key={`${seccion.id}-det-hor-${idx}`}
                    className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3 py-2 text-xs font-medium text-ink"
                  >
                    {formatHorarioLine(bloque)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-ink-muted">
                No se han definido bloques horarios para esta sección.
              </p>
            )}
          </section>
        </div>

        {seccion._alertas?.length > 0 && (
          <section className="rounded-[var(--radius-lg)] border border-warning-border bg-warning-bg/50 p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-warning uppercase">
              <AlertTriangle size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Alertas de Programación ({seccion._alertas.length})</span>
            </h3>
            <ul className="mt-2.5 space-y-2">
              {seccion._alertas.map((alerta) => (
                <li
                  key={alerta.code}
                  className="flex flex-wrap items-center gap-2 text-xs text-ink"
                >
                  <AlertaSeccionBadge
                    severity={alerta.severity}
                    label={alerta.label}
                  />
                  <span className="text-ink-secondary">{alerta.detail}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {seccion.observaciones && (
          <section className="rounded-[var(--radius-lg)] border border-edge p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <BookOpen size={14} strokeWidth={1.75} className="text-accent" />
              <span>Observaciones</span>
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              {seccion.observaciones}
            </p>
          </section>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" size="md" onClick={onClose}>
          Cerrar
        </Button>
        <Button variant="primary" size="md" onClick={() => onEdit(seccion)}>
          <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Editar Sección</span>
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
