import { useId, useRef } from 'react'
import { Check, Pencil } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { cn } from '../../../../utils/cn'
import { RECAUDOS_EXTERNOS } from '../../constants/personalAcademicoConstants'
import {
  formatRolesList,
  getApellidosYNombres,
  getRecaudosResumen,
} from '../../utils/personalAcademicoSelectors'
import { PersonaAvatar } from './PersonaAvatar'

function ExpedienteBlock({ title, rightHeader, children }) {
  return (
    <div className="rounded-[var(--radius-md)] border border-edge bg-surface">
      <div
        className={cn(
          'border-b border-edge bg-surface-subtle/50 px-3.5 py-1.5 text-xs font-medium tracking-wide text-ink-muted uppercase',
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

function DataField({ label, value, mono = false }) {
  return (
    <div className="min-w-0 space-y-1">
      <span className="block text-xs font-medium tracking-wide text-ink-muted uppercase">
        {label}
      </span>
      <span
        className={cn(
          'block text-sm font-medium text-ink',
          mono && 'font-mono tabular-nums',
        )}
      >
        {value || '—'}
      </span>
    </div>
  )
}

export function PersonalDetalleModal({ person, onClose, onEdit }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  if (!person) return null

  const apellidosNombres = getApellidosYNombres(person)
  const isExterno = person.procedencia === 'Externo'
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
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <PersonaAvatar person={person} size="lg" />

          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className="font-serif text-xl font-semibold tracking-tight text-ink"
            >
              {apellidosNombres}
            </h2>

            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-4">
              <DataField label="Cédula" value={person.cedula} mono />
              <DataField label="Procedencia" value={person.procedencia} />
              <DataField label="Condición" value={person.condicion} />
              <DataField
                label="Grado Académico"
                value={person.gradoAcademico}
              />
            </div>
          </div>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar"
          className="h-8 w-8"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4 py-4.5 text-sm">
        <ExpedienteBlock
          title="1. Identificación y Contacto"
          rightHeader={
            <span
              className={cn(
                'text-xs font-medium normal-case',
                isActivo ? 'text-success' : 'text-ink-muted',
              )}
            >
              {isActivo ? 'Activo' : 'Inactivo'}
            </span>
          }
        >
          <div className="grid grid-cols-1 divide-y divide-edge sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-3">
              <DataField
                label="Teléfono de Contacto"
                value={person.telefono}
                mono
              />
            </div>
            <div className="p-3">
              <DataField label="Correo Electrónico" value={person.correo} />
            </div>
          </div>
          <div className="border-t border-edge p-3">
            <DataField
              label="Título Profesional Obtenido"
              value={person.tituloProfesional}
            />
          </div>
          {isExterno && (
            <div className="border-t border-edge p-3">
              <DataField
                label="Institución de Origen"
                value={person.institucionOrigen}
              />
            </div>
          )}
        </ExpedienteBlock>

        <ExpedienteBlock title="2. Roles y Tutorías Activas">
          <div className="grid grid-cols-1 divide-y divide-edge sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-3">
              <DataField
                label="Roles Habilitados"
                value={formatRolesList(person.roles)}
              />
            </div>
            <div className="p-3">
              <DataField
                label="Tutorías Activas (Participantes)"
                value={`${person.tutoriasActivas} ${
                  person.tutoriasActivas === 1
                    ? 'participante'
                    : 'participantes'
                }`}
                mono
              />
            </div>
          </div>
        </ExpedienteBlock>

        <ExpedienteBlock title="3. Programas de Postgrado Adscritos">
          <div className="p-3">
            {person.programas?.length > 0 ? (
              <ul className="space-y-1 text-sm font-medium text-ink">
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
              <span className="text-sm font-medium text-ink-muted">
                Sin programas adscritos
              </span>
            )}
          </div>
        </ExpedienteBlock>

        <ExpedienteBlock title="4. Líneas de Investigación">
          <div className="p-3">
            {person.lineasInvestigacion?.length > 0 ? (
              <ul className="space-y-1 text-sm font-medium text-ink">
                {person.lineasInvestigacion.map((linea) => (
                  <li key={linea} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-ink-muted"
                    />
                    <span>{linea}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-sm font-medium text-ink-muted">
                Sin líneas registradas
              </span>
            )}
          </div>
        </ExpedienteBlock>

        {isExterno && (
          <ExpedienteBlock
            title="5. Estado de Recaudos (Personal Externo)"
            rightHeader={
              <span className="font-mono text-xs font-medium text-ink tabular-nums">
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
                    className="flex items-center justify-between px-3.5 py-2 text-sm"
                  >
                    <span className="font-medium text-ink">{rec.label}</span>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 text-xs font-medium',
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
