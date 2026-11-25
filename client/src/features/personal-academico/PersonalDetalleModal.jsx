import { useEffect, useId, useRef } from 'react'
import {
  Check,
  Pencil,
  X,
} from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { cn } from '../../utils/cn'
import {
  formatRolesList,
  formatVinculacion,
  getApellidosYNombres,
  getRecaudosResumen,
  RECAUDOS_EXTERNOS,
} from './usePersonalAcademico'

export function PersonalDetalleModal({ person, onClose, onEdit }) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  const isOpen = Boolean(person)

  useEffect(() => {
    if (!isOpen) return undefined

    previousFocusRef.current = document.activeElement
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])',
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus?.()
    }
  }, [isOpen, onClose])

  if (!person) return null

  const apellidosNombres = getApellidosYNombres(person)
  const isExterno = person.procedencia === 'Externo'
  const vinculacion = formatVinculacion(person)
  const recaudosResumen = getRecaudosResumen(person)
  const isActivo = person.disponible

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

      <div
        ref={dialogRef}
        className="relative z-10 flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg"
      >
        {/* Encabezado formal e institucional */}
        <div className="flex items-start justify-between gap-4 border-b border-edge px-6 py-4.5">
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

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Cuerpo tipo expediente administrativo */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4.5 text-sm">
          {/* Bloque 1: Identificación y Contacto */}
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface">
            <div className="border-b border-edge bg-surface-subtle/50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-ink-secondary uppercase">
              1. Identificación y Contacto
            </div>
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
          </div>

          {/* Bloque 2: Perfil Académico y Vinculación */}
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface">
            <div className="border-b border-edge bg-surface-subtle/50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-ink-secondary uppercase">
              2. Perfil Académico y Vinculación
            </div>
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
                <span className="block text-xs text-ink">
                  {person.condicion}
                </span>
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
          </div>

          {/* Bloque 3: Carga de Tutorías y Roles */}
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface">
            <div className="border-b border-edge bg-surface-subtle/50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-ink-secondary uppercase">
              3. Roles y Tutorías Activas
            </div>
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
          </div>

          {/* Bloque 4: Programas Adscritos */}
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface">
            <div className="border-b border-edge bg-surface-subtle/50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-ink-secondary uppercase">
              4. Programas de Postgrado Adscritos
            </div>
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
          </div>

          {/* Bloque 5: Líneas Oficiales de Investigación */}
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface">
            <div className="border-b border-edge bg-surface-subtle/50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-ink-secondary uppercase">
              5. Líneas de Investigación (UNEFA Táchira)
            </div>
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
          </div>

          {/* Bloque 6: Estado de Recaudos (solo para Externos) */}
          {isExterno && (
            <div className="rounded-[var(--radius-md)] border border-edge bg-surface">
              <div className="flex items-center justify-between border-b border-edge bg-surface-subtle/50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-ink-secondary uppercase">
                <span>6. Estado de Recaudos (Personal Externo)</span>
                <span className="font-mono text-xs font-semibold tabular-nums text-ink">
                  {recaudosResumen.completed}/{recaudosResumen.total}
                </span>
              </div>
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
            </div>
          )}
        </div>

        {/* Pie formal del modal */}
        <div className="flex items-center justify-end gap-2.5 border-t border-edge bg-surface-subtle/50 px-6 py-3.5">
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
        </div>
      </div>
    </div>
  )
}
