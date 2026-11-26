import { useEffect, useId, useRef } from 'react'
import {
  AlertTriangle,
  BookOpen,
  CalendarClock,
  GraduationCap,
  Languages,
  Mail,
  Pencil,
  Phone,
  X,
} from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { cn } from '../../utils/cn'
import { REGLAS_NORMATIVAS } from './participantesConstants'
import {
  AlertaPill,
  AsignaturaEstadoBadge,
  CondicionBadge,
  IdiomaBadge,
  PermanenciaBadge,
} from './ParticipanteBadges'
import {
  formatReconocidasLabel,
  getAlertasParticipante,
  getApellidosYNombres,
  getPermanenciaResumen,
  getProgramaConfig,
} from './useParticipantes'

export function TrayectoriaDetalleModal({ participante, onClose, onEdit }) {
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

  if (!participante) return null

  const programaCfg = getProgramaConfig(participante.programa)
  const permanencia = getPermanenciaResumen(participante)
  const alertas = getAlertasParticipante(participante)
  const { trayectoria } = participante

  const ucAprobadas = trayectoria.unidadesCreditoAprobadas
  const ucMinimas = programaCfg.ucMinimas
  const progresoPct = Math.min(100, Math.round((ucAprobadas / ucMinimas) * 100))
  const indiceBajoMinimo =
    trayectoria.indiceAcademico > 0 &&
    trayectoria.indiceAcademico < REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA

  const reconocidasTexto = formatReconocidasLabel(
    trayectoria.unidadesCreditoReconocidas,
  )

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
        {/* Encabezado institucional */}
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
              <CondicionBadge condicion={participante.condicionAcademica} />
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
                · Cohorte {participante.cohorte}
                {participante.terminoActual
                  ? ` · Término ${participante.terminoActual}`
                  : ''}
              </span>
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha de trayectoria"
            className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Contenido desplazable */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Alertas académicas activas */}
          {alertas.length > 0 && (
            <div className="space-y-2" aria-label="Alertas académicas">
              {alertas.map((alerta, index) => (
                <AlertaPill
                  key={`${alerta.area}-${index}`}
                  nivel={alerta.nivel}
                  mensaje={alerta.mensaje}
                />
              ))}
            </div>
          )}

          {/* Indicadores clave de trayectoria */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
              <p className="text-xs font-medium text-ink-muted">
                Progreso UC
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
                {ucAprobadas}{' '}
                <span className="text-sm font-medium text-ink-muted">
                  / {ucMinimas}
                </span>
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-edge">
                <div
                  className="h-full rounded-full bg-accent transition-[width] duration-200"
                  style={{ width: `${progresoPct}%` }}
                />
              </div>
              <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
                {progresoPct}% completado
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
              <p className="text-xs font-medium text-ink-muted">
                Índice Académico
              </p>
              <p
                className={cn(
                  'mt-1 text-lg font-bold tracking-tight tabular-nums',
                  indiceBajoMinimo ? 'text-danger' : 'text-ink',
                )}
              >
                {trayectoria.indiceAcademico > 0
                  ? trayectoria.indiceAcademico.toFixed(2)
                  : '—'}
              </p>
              <p className="mt-1.5 text-[11px] text-ink-muted tabular-nums">
                Mínimo permanencia: 14,50
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
              <p className="text-xs font-medium text-ink-muted">Permanencia</p>
              <div className="mt-1">
                <PermanenciaBadge
                  estado={permanencia.estado}
                  fechaLimite={permanencia.fechaLimite}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-ink-muted tabular-nums">
                Límite: {permanencia.fechaLimite ?? 'Sin ingreso'}
              </p>
              <p className="text-[11px] text-ink-muted tabular-nums">
                Máx. {permanencia.aniosPermitidos} años
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
              <p className="text-xs font-medium text-ink-muted">
                Est. Individualizados
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
                {trayectoria.estudiosIndividualizados.aprobados}{' '}
                <span className="text-sm font-medium text-ink-muted">
                  / {programaCfg.estudiosIndividualizadosRequeridos}
                </span>
              </p>
              <p className="mt-1.5 text-[11px] text-ink-muted">
                {trayectoria.estudiosIndividualizados.enCurso
                  ? 'En curso actualmente'
                  : 'Sin estudio activo'}
              </p>
            </div>
          </div>

          {/* Datos de contacto, reconocimientos e idioma */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="rounded-[var(--radius-lg)] border border-edge p-4">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <Languages size={14} strokeWidth={1.75} className="text-accent" />
                <span>Idioma, Reconocimiento y Contacto</span>
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-muted">Idioma ({trayectoria.idiomaInstrumental.idioma})</dt>
                  <dd>
                    <IdiomaBadge
                      estado={trayectoria.idiomaInstrumental.estado}
                      nota={trayectoria.idiomaInstrumental.nota}
                    />
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-muted">UC Reconocidas</dt>
                  <dd className="font-medium text-ink tabular-nums">
                    {reconocidasTexto}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-muted">UC Acreditadas (Baremo)</dt>
                  <dd className="font-medium text-ink tabular-nums">
                    {trayectoria.unidadesCreditoAcreditadas} /{' '}
                    {programaCfg.maxAcreditacionUC} máx.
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
                <GraduationCap
                  size={14}
                  strokeWidth={1.75}
                  className="text-accent"
                />
                <span>Estado de Investigación</span>
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-muted">Etapa actual</dt>
                  <dd className="font-medium text-ink">
                    {trayectoria.investigacion.etapa}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-muted">Tutor asignado</dt>
                  <dd className="font-medium text-ink">
                    {trayectoria.investigacion.tutorNombre || 'Sin asignar'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Línea de investigación</dt>
                  <dd className="mt-0.5 text-xs font-medium text-ink-secondary">
                    {trayectoria.investigacion.lineaInvestigacion || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">
                    Título de trabajo / tesis
                  </dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-ink">
                    {trayectoria.investigacion.tituloTrabajo ||
                      'Aún no registrado en Comité Académico.'}
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          {/* Historial de Unidades Curriculares */}
          <section>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <BookOpen size={14} strokeWidth={1.75} className="text-accent" />
                <span>
                  Unidades Curriculares Registradas (
                  {trayectoria.asignaturasCursadas.length})
                </span>
              </h3>
              <span className="inline-flex items-center gap-1 text-xs text-ink-muted tabular-nums">
                <CalendarClock size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>Ingreso: {participante.fechaIngreso ?? 'Pendiente'}</span>
              </span>
            </div>

            {trayectoria.asignaturasCursadas.length === 0 ? (
              <div className="rounded-[var(--radius-lg)] border border-dashed border-edge-strong bg-surface-subtle/40 px-4 py-6 text-center text-sm text-ink-muted">
                No hay unidades curriculares registradas para este participante.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-edge">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                    <tr>
                      <th className="px-3.5 py-2.5">Código</th>
                      <th className="px-3.5 py-2.5">Unidad Curricular</th>
                      <th className="px-3 py-2.5 text-center">UC</th>
                      <th className="px-3 py-2.5">Período</th>
                      <th className="px-3 py-2.5 text-center">Intento</th>
                      <th className="px-3 py-2.5 text-center">Inasist.</th>
                      <th className="px-3 py-2.5 text-center">Nota</th>
                      <th className="px-3.5 py-2.5">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-edge">
                    {trayectoria.asignaturasCursadas.map((asig, idx) => {
                      const inasistenciaCritica =
                        asig.intento > 1 && asig.inasistenciaPct >= 15
                      return (
                        <tr
                          key={`${asig.codigo}-${asig.periodo}-${idx}`}
                          className="hover:bg-surface-subtle/50"
                        >
                          <td className="px-3.5 py-2.5 font-mono text-xs font-medium text-ink">
                            {asig.codigo}
                          </td>
                          <td className="px-3.5 py-2.5 text-ink">
                            {asig.nombre}
                          </td>
                          <td className="px-3 py-2.5 text-center text-ink-secondary tabular-nums">
                            {asig.uc}
                          </td>
                          <td className="px-3 py-2.5 font-mono text-xs text-ink-secondary tabular-nums">
                            {asig.periodo}
                          </td>
                          <td className="px-3 py-2.5 text-center tabular-nums">
                            <span
                              className={cn(
                                'inline-flex items-center gap-1 text-xs font-medium',
                                asig.intento > 1
                                  ? 'text-warning'
                                  : 'text-ink-secondary',
                              )}
                            >
                              {asig.intento > 1 && (
                                <AlertTriangle
                                  size={12}
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                              )}
                              #{asig.intento}
                            </span>
                          </td>
                          <td
                            className={cn(
                              'px-3 py-2.5 text-center text-xs tabular-nums',
                              inasistenciaCritica
                                ? 'font-semibold text-danger'
                                : 'text-ink-secondary',
                            )}
                          >
                            {asig.inasistenciaPct}%
                          </td>
                          <td className="px-3 py-2.5 text-center font-semibold text-ink tabular-nums">
                            {asig.calificacion !== null
                              ? asig.calificacion
                              : '—'}
                          </td>
                          <td className="px-3.5 py-2.5">
                            <AsignaturaEstadoBadge estado={asig.estado} />
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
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
            <span>Actualizar Trayectoria</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
