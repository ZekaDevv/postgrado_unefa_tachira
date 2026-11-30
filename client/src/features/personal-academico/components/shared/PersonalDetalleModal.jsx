import { useId, useRef } from 'react'
import { Check, Pencil } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { cn } from '../../../../utils/cn'
import { RECAUDOS_EXTERNOS } from '../../constants/personalAcademicoConstants'
import {
  formatRolesList,
  formatVinculacion,
  getApellidosYNombres,
  getRecaudosResumen,
} from '../../utils/personalAcademicoSelectors'

function ExpedienteBlock({ title, rightHeader, children }) {
  return (
    <div className="rounded-[var(--radius-md)] border border-edge bg-surface">
      <div
        className={cn(
          'border-b border-edge bg-surface-subtle/50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-ink-secondary uppercase',
          rightHeader && 'flex items-center justify-between',
        )}
      >
        <span>{title}</span>
        {rightHeader}
      </div>
      {children}
    </div>
  )
}

export function PersonalDetalleModal({ person, onClose, onEdit }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  if (!person) return null

  const apellidosNombres = getApellidosYNombres(person)
  const isExterno = person.procedencia === 'Externo'
  const vinculacion = formatVinculacion(person)
  const recaudosResumen = getRecaudosResumen(person)
  const isActivo = person.disponible

  return (
    <Modal
      isOpen={Boolean(person)}
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="2xl"
    >
      <Modal.Header className="py-4.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-ink-muted">
            <span className="font-mono font-medium tracking-wide text-ink tabular-nums">
              {person.cedula}
            </span>
            <span>·</span>
            <span className="font-medium text-ink-secondary">
              {vinculacion}
            </span>
            <span>·</span>
            <span
              className={cn(
                'inline-flex items-center gap-1 font-medium',
                isActivo ? 'text-success' : 'text-ink-muted',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  isActivo ? 'bg-success' : 'bg-ink-muted',
                )}
              />
              {isActivo ? 'Activo' : 'Inactivo'}
            </span>
          </div>

          <h2
            id={titleId}
            className="mt-1 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {apellidosNombres}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {person.tituloProfesional || person.gradoAcademico}
          </p>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar"
          className="h-8 w-8"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4 py-4.5 text-sm">
        <ExpedienteBlock title="1. Identificación y Contacto">
          <div className="grid grid-cols-1 divide-y divide-edge sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="space-y-1.5 p-3">
              <span className="block text-[11px] font-medium text-ink-muted">
                Cédula de Identidad
              </span>
              <span className="block font-mono text-xs font-semibold text-ink tabular-nums">
                {person.cedula}
              </span>
            </div>
            <div className="space-y-1.5 p-3">
              <span className="block text-[11px] font-medium text-ink-muted">
                Teléfono de Contacto
              </span>
              <span className="block font-mono text-xs font-semibold text-ink tabular-nums">
                {person.telefono || '—'}
              </span>
            </div>
          </div>
          <div className="border-t border-edge p-3">
            <span className="block text-[11px] font-medium text-ink-muted">
              Correo Electrónico
            </span>
            <span className="block text-xs text-ink">
              {person.correo || '—'}
            </span>
          </div>
        </ExpedienteBlock>

        <ExpedienteBlock title="2. Perfil Académico y Vinculación">
          <div className="grid grid-cols-1 divide-y divide-edge sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="space-y-1.5 p-3">
              <span className="block text-[11px] font-medium text-ink-muted">
                Grado Académico
              </span>
              <span className="block text-xs font-semibold text-ink">
                {person.gradoAcademico}
              </span>
            </div>
            <div className="space-y-1.5 p-3">
              <span className="block text-[11px] font-medium text-ink-muted">
                Condición
              </span>
              <span className="block text-xs text-ink">{person.condicion}</span>
            </div>
            <div className="space-y-1.5 p-3">
              <span className="block text-[11px] font-medium text-ink-muted">
                Procedencia
              </span>
              <span className="block text-xs text-ink">
                {person.procedencia}
              </span>
            </div>
          </div>
          <div className="border-t border-edge p-3">
            <span className="block text-[11px] font-medium text-ink-muted">
              Título Profesional Obtenido
            </span>
            <span className="block text-xs text-ink">
              {person.tituloProfesional || '—'}
            </span>
          </div>
          {isExterno && (
            <div className="border-t border-edge p-3">
              <span className="block text-[11px] font-medium text-ink-muted">
                Institución de Origen
              </span>
              <span className="block text-xs text-ink">
                {person.institucionOrigen || '—'}
              </span>
            </div>
          )}
        </ExpedienteBlock>

        <ExpedienteBlock title="3. Roles y Tutorías Activas">
          <div className="grid grid-cols-1 divide-y divide-edge sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="space-y-1.5 p-3">
              <span className="block text-[11px] font-medium text-ink-muted">
                Roles Habilitados
              </span>
              <span className="block text-xs font-medium text-ink">
                {formatRolesList(person.roles)}
              </span>
            </div>
            <div className="space-y-1.5 p-3">
              <span className="block text-[11px] font-medium text-ink-muted">
                Tutorías Activas (Participantes)
              </span>
              <span className="block font-mono text-xs font-semibold text-ink tabular-nums">
                {person.tutoriasActivas}{' '}
                {person.tutoriasActivas === 1
                  ? 'participante'
                  : 'participantes'}
              </span>
            </div>
          </div>
        </ExpedienteBlock>

        <ExpedienteBlock title="4. Programas de Postgrado Adscritos">
          <div className="p-3">
            {person.programas?.length > 0 ? (
              <ul className="space-y-1 text-xs text-ink">
                {person.programas.map((prog) => (
                  <li key={prog} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-ink-muted"
                    />
                    <span>{prog}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-xs text-ink-muted">
                Sin programas adscritos
              </span>
            )}
          </div>
        </ExpedienteBlock>

        <ExpedienteBlock title="5. Líneas de Investigación (UNEFA Táchira)">
          <div className="p-3">
            {person.lineasInvestigacion?.length > 0 ? (
              <ul className="space-y-1 text-xs text-ink">
                {person.lineasInvestigacion.map((linea) => (
                  <li key={linea} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-accent"
                    />
                    <span>{linea}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-xs text-ink-muted">
                Sin líneas registradas
              </span>
            )}
          </div>
        </ExpedienteBlock>

        {isExterno && (
          <ExpedienteBlock
            title="6. Estado de Recaudos (Personal Externo)"
            rightHeader={
              <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                {recaudosResumen.completed}/{recaudosResumen.total}
              </span>
            }
          >
            <div className="divide-y divide-edge">
              {RECAUDOS_EXTERNOS.map((rec) => {
                const consignado = Boolean(person.recaudosExterno?.[rec.key])
                return (
                  <div
                    key={rec.key}
                    className="flex items-center justify-between px-3.5 py-2 text-xs"
                  >
                    <span className="text-ink">{rec.label}</span>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 font-medium',
                        consignado ? 'text-success' : 'text-ink-muted',
                      )}
                    >
                      {consignado && (
                        <Check
                          size={12}
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      )}
                      <span>{consignado ? 'Consignado' : 'Pendiente'}</span>
                    </span>
                  </div>
                )
              })}
            </div>
          </ExpedienteBlock>
        )}
      </Modal.Body>

      <Modal.Footer className="bg-surface-subtle/50">
        {onEdit && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              onClose()
              onEdit(person)
            }}
          >
            <Pencil size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Editar ficha</span>
          </Button>
        )}
        <Button type="button" variant="primary" size="sm" onClick={onClose}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
