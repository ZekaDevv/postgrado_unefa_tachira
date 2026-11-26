import { useEffect, useId, useRef } from 'react'
import {
  CalendarCheck2,
  Check,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Mail,
  Pencil,
  Phone,
  UserCheck,
  X,
  XCircle,
} from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { cn } from '../../utils/cn'
import {
  EstadoAdmisionBadge,
  IdiomaBadge,
  OrigenTituloBadge,
} from './ParticipanteBadges'
import {
  getApellidosYNombres,
  getRecaudosAdmisionResumen,
  getRecaudosRequeridosPorOrigen,
} from './useParticipantes'

export function AdmisionDetalleModal({
  participante,
  onClose,
  onEdit,
  onToggleRecaudo,
  onCambiarEstado,
}) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  const isOpen = Boolean(participante)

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
          'a[href], button:not(:disabled), input:not(:disabled), [tabindex]:not([tabindex="-1"])',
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

  if (!participante) return null

  const { admision, trayectoria } = participante
  const recaudosRequeridos = getRecaudosRequeridosPorOrigen(
    participante.origenTitulo,
    participante.esExtranjeroResidente,
  )
  const recaudosResumen = getRecaudosAdmisionResumen(participante)
  const recaudosPct =
    recaudosResumen.total > 0
      ? Math.round((recaudosResumen.completed / recaudosResumen.total) * 100)
      : 0

  const esEnProceso =
    admision.estado === 'Preinscrito' ||
    admision.estado === 'En Revisión' ||
    admision.estado === 'Entrevista Programada'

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
        className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg"
      >
        {/* Encabezado */}
        <div className="flex items-start justify-between gap-4 border-b border-edge px-6 py-4.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="font-mono font-medium tracking-wide text-ink tabular-nums">
                {participante.expediente}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-ink-secondary tabular-nums">
                {participante.cedula}
              </span>
              <span aria-hidden="true">·</span>
              <EstadoAdmisionBadge estado={admision.estado} />
              <OrigenTituloBadge origen={participante.origenTitulo} />
            </div>

            <h2
              id={titleId}
              className="mt-1.5 font-serif text-xl font-semibold tracking-tight text-ink"
            >
              {getApellidosYNombres(participante)}
            </h2>

            <p className="mt-0.5 text-sm text-ink-secondary">
              {participante.programa}{' '}
              <span className="text-ink-muted">
                · Cohorte {participante.cohorte} · Período{' '}
                {participante.periodoIngreso}
              </span>
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha de admisión"
            className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Contenido desplazable */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* 4 indicadores de admisión */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
              <p className="text-xs font-medium text-ink-muted">Recaudos</p>
              <p className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
                {recaudosResumen.completed}{' '}
                <span className="text-sm font-medium text-ink-muted">
                  / {recaudosResumen.total}
                </span>
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-edge">
                <div
                  className={cn(
                    'h-full rounded-full transition-[width] duration-200',
                    recaudosResumen.isComplete ? 'bg-success' : 'bg-warning',
                  )}
                  style={{ width: `${recaudosPct}%` }}
                />
              </div>
              <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
                {recaudosResumen.isComplete
                  ? 'Expediente completo'
                  : `Faltan ${recaudosResumen.total - recaudosResumen.completed}`}
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
              <p className="text-xs font-medium text-ink-muted">
                Evaluación Baremo
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
                {admision.puntajeBaremo !== null
                  ? `${admision.puntajeBaremo} pts`
                  : 'Pendiente'}
              </p>
              <p className="mt-1.5 text-[11px] text-ink-muted">
                Credenciales académicas
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
              <p className="text-xs font-medium text-ink-muted">Entrevista</p>
              <p className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums">
                {admision.fechaEntrevista ?? 'Por programar'}
              </p>
              <p className="mt-1.5 text-[11px] text-ink-muted">
                Comité Académico
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
              <p className="text-xs font-medium text-ink-muted">
                Idioma Instrumental
              </p>
              <div className="mt-1.5">
                <IdiomaBadge
                  estado={trayectoria.idiomaInstrumental.estado}
                  nota={trayectoria.idiomaInstrumental.nota}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-ink-muted">
                {trayectoria.idiomaInstrumental.idioma}
              </p>
            </div>
          </div>

          {/* Datos previos y propuesta de investigación */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="rounded-[var(--radius-lg)] border border-edge p-4">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <GraduationCap
                  size={14}
                  strokeWidth={1.75}
                  className="text-accent"
                />
                <span>Perfil de Ingreso y Contacto</span>
              </h3>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-muted">Título de pregrado</dt>
                  <dd className="text-right font-medium text-ink">
                    {participante.tituloPregrado || '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-muted">Universidad</dt>
                  <dd className="text-right font-medium text-ink">
                    {participante.universidadOrigen || '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-muted">Preinscripción</dt>
                  <dd className="font-mono text-xs text-ink tabular-nums">
                    {participante.fechaPreinscripcion ?? '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-muted">Fecha de ingreso</dt>
                  <dd className="font-mono text-xs text-ink tabular-nums">
                    {participante.fechaIngreso ?? 'Pendiente'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-edge/70 pt-2">
                  <dt className="inline-flex items-center gap-1.5 text-ink-muted">
                    <Phone size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>Teléfono</span>
                  </dt>
                  <dd className="font-mono text-xs text-ink tabular-nums">
                    {participante.telefono || '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-1.5 text-ink-muted">
                    <Mail size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>Correo</span>
                  </dt>
                  <dd className="truncate text-xs text-ink">
                    {participante.correo || '—'}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="rounded-[var(--radius-lg)] border border-edge p-4">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <CalendarCheck2
                  size={14}
                  strokeWidth={1.75}
                  className="text-accent"
                />
                <span>Propuesta de Investigación</span>
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs text-ink-muted">
                    Línea de investigación
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-ink">
                    {admision.propuestaInvestigacion.lineaInvestigacion || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Título tentativo</dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-ink">
                    {admision.propuestaInvestigacion.tituloTentativo ||
                      'Sin propuesta registrada aún.'}
                  </dd>
                </div>
                {admision.observaciones && (
                  <div className="border-t border-edge/70 pt-2.5">
                    <dt className="text-xs text-ink-muted">Observaciones</dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                      {admision.observaciones}
                    </dd>
                  </div>
                )}
              </dl>
            </section>
          </div>

          {/* Checklist interactivo de recaudos */}
          <section>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <ClipboardList
                  size={14}
                  strokeWidth={1.75}
                  className="text-accent"
                />
                <span>
                  Verificación de Recaudos ({recaudosResumen.completed}/
                  {recaudosResumen.total})
                </span>
              </h3>
              <span className="text-xs text-ink-muted">
                Haz clic en un recaudo para actualizar su recepción
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {recaudosRequeridos.map((item) => {
                const checked = Boolean(admision.recaudos[item.key])
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onToggleRecaudo(participante.id, item.key)}
                    className={cn(
                      'flex items-start gap-2.5 rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-xs transition-colors duration-150',
                      checked
                        ? 'border-success-border bg-success-bg/60 text-ink'
                        : 'border-edge bg-surface hover:bg-surface-subtle/60 text-ink-secondary',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border',
                        checked
                          ? 'border-success bg-success text-on-brand'
                          : 'border-edge-strong bg-surface',
                      )}
                    >
                      {checked && <Check size={11} strokeWidth={2.5} />}
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Acciones rápidas de decisión de admisión */}
          {esEnProceso && (
            <section className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                    Decisión del Proceso de Admisión
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Al aprobar el ingreso, el aspirante pasa automáticamente a
                    participante activo en Trayectoria Académica.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {admision.estado !== 'Entrevista Programada' && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        onCambiarEstado(
                          participante.id,
                          'Entrevista Programada',
                        )
                      }
                    >
                      <CalendarCheck2
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Pasar a Entrevista</span>
                    </Button>
                  )}

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      onCambiarEstado(participante.id, 'No Admitido')
                    }
                    className="text-danger hover:bg-danger-bg"
                  >
                    <XCircle size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>No Admitir</span>
                  </Button>

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onCambiarEstado(participante.id, 'Admitido')}
                  >
                    <UserCheck
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Aprobar Ingreso</span>
                  </Button>
                </div>
              </div>
            </section>
          )}

          {admision.estado === 'Admitido' && (
            <div className="flex items-center gap-2 rounded-[var(--radius-md)] border border-success-border bg-success-bg px-3.5 py-2.5 text-xs font-medium text-success">
              <CheckCircle2
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>
                Ingreso formalizado el {participante.fechaIngreso ?? '—'}. Este
                participante ya forma parte del registro de Trayectoria
                Académica.
              </span>
            </div>
          )}
        </div>

        {/* Pie de modal */}
        <div className="flex items-center justify-end gap-2.5 border-t border-edge bg-surface-subtle/40 px-6 py-3.5">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cerrar
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={() => onEdit(participante)}
          >
            <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>Editar Datos</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
