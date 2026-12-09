import { useId, useRef } from 'react'
import { Pencil } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { cn } from '../../../../utils/cn'
import { PersonaAvatar } from '../../../personal-academico/components/shared/PersonaAvatar'
import { formatHorarioLine } from '../../utils/programacionSelectors'

export function SeccionDetalleModal({ seccion, onClose, onEdit }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  if (!seccion) return null

  const docenteNombre =
    seccion._docenteLive?.nombreCompleto ||
    seccion.docente?.nombreCompleto ||
    'Sin asignar'
  const gradoEfectivo =
    seccion._docenteLive?.gradoAcademico || seccion.docente?.gradoAcademico
  const creditos = Number(seccion.unidadesCredito ?? 0)
  const creditosTexto = `${creditos} ${creditos === 1 ? 'crédito' : 'créditos'}`

  const partesNombre = docenteNombre.split(/\s+/)
  const fallbackNombres = seccion._docenteLive?.nombres || partesNombre[0] || ''
  const fallbackApellidos =
    seccion._docenteLive?.apellidos || partesNombre.slice(1).join(' ')

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="2xl"
    >
      <Modal.Header className="py-4">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
            <span className="font-mono font-semibold text-ink tabular-nums">
              {seccion.codigoAsignatura}
            </span>
            <span aria-hidden="true">·</span>
            <span>Sección {seccion.seccion}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-ink">{seccion.estado}</span>
          </div>

          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {seccion.nombreAsignatura}
          </h2>

          <p className="text-xs text-ink-secondary tabular-nums">
            {seccion.programaNombre} · Cohorte {seccion.codigoCohorte} ·
            Término {seccion.termino}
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
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-4 py-3">
            <p className="text-xs font-medium text-ink-secondary">Créditos</p>
            <p className="mt-1 text-sm font-semibold text-ink tabular-nums">
              {creditosTexto}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-4 py-3">
            <p className="text-xs font-medium text-ink-secondary">
              Cupo Máximo
            </p>
            <p className="mt-1 text-sm font-semibold text-ink tabular-nums">
              {seccion.cupoMaximo} participantes
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-4 py-3">
            <p className="text-xs font-medium text-ink-secondary">
              Día de Clases
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">Sábado</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-[var(--radius-md)] border border-edge p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Docente Asignado
            </h3>

            <div className="mt-3 flex items-start gap-3">
              {(seccion._docenteLive || seccion.docente?.nombreCompleto) && (
                <PersonaAvatar
                  nombres={fallbackNombres}
                  apellidos={fallbackApellidos}
                  cedula={seccion._docenteLive?.cedula ?? seccion.id}
                  foto={seccion._docenteLive?.fotoUrl ?? ''}
                  size="sm"
                />
              )}

              <dl className="min-w-0 flex-1 space-y-2">
                <div>
                  <dt className="text-xs text-ink-secondary">Nombre</dt>
                  <dd className="text-sm font-semibold text-ink">
                    {docenteNombre}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-secondary">
                    Grado Académico
                  </dt>
                  <dd className="text-sm font-medium text-ink">
                    {gradoEfectivo || 'Sin especificar'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-secondary">
                    Propuesto por Comité Académico
                  </dt>
                  <dd className="text-sm font-medium text-ink">
                    {seccion.docente?.propuestoPorComite ? 'Sí' : 'No'}
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          <section className="rounded-[var(--radius-md)] border border-edge p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Horarios y Aulas
            </h3>

            {seccion.horarios?.length > 0 ? (
              <dl className="mt-3 space-y-2.5">
                {seccion.horarios.map((bloque, idx) => (
                  <div
                    key={`${seccion.id}-det-hor-${idx}`}
                    className="rounded-[var(--radius-sm)] border border-edge bg-surface-subtle/40 px-3 py-2"
                  >
                    <dt className="text-xs text-ink-secondary">
                      Bloque {idx + 1}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink tabular-nums">
                      {formatHorarioLine(bloque)}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-3 text-sm text-ink-secondary">
                Sin horario asignado.
              </p>
            )}
          </section>
        </div>

        {seccion._alertas?.length > 0 && (
          <section className="rounded-[var(--radius-md)] border border-edge p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Observaciones de Programación
            </h3>
            <ul className="mt-2.5 divide-y divide-edge">
              {seccion._alertas.map((alerta) => (
                <li key={alerta.code} className="py-2 first:pt-0 last:pb-0">
                  <p
                    className={cn(
                      'text-xs font-semibold',
                      alerta.severity === 'danger'
                        ? 'text-danger'
                        : 'text-warning',
                    )}
                  >
                    {alerta.label}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-secondary">
                    {alerta.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {seccion.observaciones && (
          <section className="rounded-[var(--radius-md)] border border-edge p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Observaciones Generales
            </h3>
            <p className="mt-1.5 text-sm text-ink">{seccion.observaciones}</p>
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
