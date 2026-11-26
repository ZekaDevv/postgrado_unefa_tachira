import { useEffect, useId, useRef, useState } from 'react'
import { Award, Check, CheckCircle2, ClipboardCheck, X } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Label } from '../../components/ui/Label'
import { cn } from '../../utils/cn'
import { MODALIDADES_GRADO, REQUISITOS_GRADO } from './participantesConstants'
import { CondicionBadge } from './ParticipanteBadges'
import {
  getApellidosYNombres,
  getProgramaConfig,
  getRequisitosGradoResumen,
} from './useParticipantes'

export function EgresoDetalleModal({
  participante,
  onClose,
  onToggleRequisito,
  onActualizarEgreso,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  const [modalidad, setModalidad] = useState(
    () => participante?.egreso?.modalidadGrado ?? '',
  )
  const [fechaEgreso, setFechaEgreso] = useState(
    () => participante?.egreso?.fechaEgreso ?? '',
  )

  const isOpen = Boolean(participante)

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

  if (!participante) return null

  const programaCfg = getProgramaConfig(participante.programa)
  const reqResumen = getRequisitosGradoResumen(participante)
  const pct = Math.round((reqResumen.completed / reqResumen.total) * 100)

  const handleSaveModalidad = () => {
    onActualizarEgreso(participante.id, {
      modalidadGrado: modalidad || null,
      fechaEgreso: fechaEgreso || null,
    })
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

      <div className="relative z-10 flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg">
        <div className="flex items-start justify-between gap-4 border-b border-edge px-6 py-4.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="font-mono font-medium text-ink tabular-nums">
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
              Requisitos de Grado — {getApellidosYNombres(participante)}
            </h2>

            <p className="mt-0.5 text-xs text-ink-secondary">
              {participante.programa} · Cohorte {participante.cohorte} ·{' '}
              <span className="tabular-nums">
                {participante.trayectoria.unidadesCreditoAprobadas}/
                {programaCfg.ucMinimas} UC · Índice{' '}
                {participante.trayectoria.indiceAcademico.toFixed(2)}
              </span>
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar verificación de egreso"
            className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Progreso general */}
          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-4">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-2 font-medium text-ink">
                <Award size={16} strokeWidth={1.75} className="text-accent" />
                <span>Progreso para conferimiento de título</span>
              </span>
              <span className="font-semibold text-ink tabular-nums">
                {reqResumen.completed} / {reqResumen.total} ({pct}%)
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-edge">
              <div
                className={cn(
                  'h-full rounded-full transition-[width] duration-200',
                  reqResumen.isComplete ? 'bg-success' : 'bg-accent',
                )}
                style={{ width: `${pct}%` }}
              />
            </div>
            {reqResumen.isComplete && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-success">
                <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  Todos los requisitos completados. Condición actualizada a
                  Egresado.
                </span>
              </p>
            )}
          </div>

          {/* Checklist interactivo */}
          <section>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <ClipboardCheck
                  size={14}
                  strokeWidth={1.75}
                  className="text-accent"
                />
                <span>Lista de Verificación de Egreso</span>
              </h3>
              <span className="text-xs text-ink-muted">
                Marca cada requisito verificado en el expediente
              </span>
            </div>

            <div className="space-y-2">
              {REQUISITOS_GRADO.map((req) => {
                const checked = Boolean(
                  participante.egreso.requisitosGrado[req.key],
                )
                return (
                  <button
                    key={req.key}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onToggleRequisito(participante.id, req.key)}
                    className={cn(
                      'flex w-full items-start gap-2.5 rounded-[var(--radius-md)] border px-3.5 py-2.5 text-left text-xs transition-colors duration-150',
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
                    <span className="leading-snug">{req.label}</span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Modalidad y fecha de egreso */}
          <section className="grid grid-cols-1 gap-3 border-t border-edge pt-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="egr-modalidad" className="mb-1">
                Modalidad de Grado
              </Label>
              <select
                id="egr-modalidad"
                value={modalidad}
                onChange={(e) => setModalidad(e.target.value)}
                className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
              >
                <option value="">Por definir</option>
                {MODALIDADES_GRADO.map((mod) => (
                  <option key={mod} value={mod}>
                    {mod}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="egr-fecha" className="mb-1">
                Fecha de Egreso / Acto
              </Label>
              <Input
                id="egr-fecha"
                type="date"
                value={fechaEgreso}
                onChange={(e) => setFechaEgreso(e.target.value)}
                className="tabular-nums"
              />
            </div>
          </section>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-edge bg-surface-subtle/40 px-6 py-3.5">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cerrar
          </Button>
          <Button variant="primary" size="md" onClick={handleSaveModalidad}>
            Guardar Modalidad
          </Button>
        </div>
      </div>
    </div>
  )
}
