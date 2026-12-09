import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { PARTICIPANTES_PATHS } from '../../../layout/constants/navigation'
import { buildRutaConPrograma } from '../../utils/panelControlNavigation'

const DONUT_RADIUS = 54
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS

export function SituacionAcademicaDonutSvg({
  situacion,
  isAnimated,
  programaSeleccionado,
}) {
  const navigate = useNavigate()
  const rutaTrayectoria = buildRutaConPrograma(
    PARTICIPANTES_PATHS.trayectoriaAcademica,
    programaSeleccionado,
  )
  const rutaRegulares = buildRutaConPrograma(
    PARTICIPANTES_PATHS.trayectoriaAcademica,
    programaSeleccionado,
    { situacion: 'regular' },
  )
  const rutaAlerta = buildRutaConPrograma(
    PARTICIPANTES_PATHS.trayectoriaAcademica,
    programaSeleccionado,
    { situacion: 'alerta' },
  )
  const total = situacion.total
  const regularFrac = total > 0 ? situacion.regulares / total : 0
  const alertaFrac = total > 0 ? situacion.conAlerta / total : 0

  const regularOffset = isAnimated
    ? DONUT_CIRCUMFERENCE * (1 - regularFrac)
    : DONUT_CIRCUMFERENCE
  const alertaOffset = isAnimated
    ? DONUT_CIRCUMFERENCE * (1 - alertaFrac)
    : DONUT_CIRCUMFERENCE
  const alertaRotation = -90 + regularFrac * 360

  return (
    <section
      aria-labelledby="situacion-academica-heading"
      className="flex h-full w-full min-w-0 flex-col justify-between rounded-[var(--radius-lg)] border border-edge bg-surface p-6 transition-colors duration-150 hover:border-edge-strong"
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          id="situacion-academica-heading"
          className="font-serif text-[1.25rem] font-semibold tracking-tight text-ink"
        >
          Situación Académica
        </h2>

        <button
          type="button"
          onClick={() => navigate(rutaTrayectoria)}
          className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2 py-1 text-xs font-semibold text-brand transition-colors hover:bg-surface-subtle hover:text-accent"
        >
          <span>Trayectoria</span>
          <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex w-full flex-col items-center gap-6 rounded-[var(--radius-md)] p-2 text-left sm:flex-row sm:justify-between">
        <div className="relative flex h-[140px] w-[140px] shrink-0 items-center justify-center">
          <svg
            width="140"
            height="140"
            viewBox="0 0 140 140"
            fill="none"
            role="img"
            aria-label={`Participantes regulares: ${situacion.regularesPct} por ciento`}
          >
            <circle
              cx="70"
              cy="70"
              r={DONUT_RADIUS}
              fill="none"
              stroke="var(--border-default)"
              strokeWidth="14"
            />
            {situacion.regulares > 0 && (
              <circle
                cx="70"
                cy="70"
                r={DONUT_RADIUS}
                fill="none"
                stroke="var(--color-brand)"
                strokeWidth="14"
                strokeDasharray={DONUT_CIRCUMFERENCE}
                strokeDashoffset={regularOffset}
                transform="rotate(-90 70 70)"
                onClick={() => navigate(rutaRegulares)}
                className="cursor-pointer"
                style={{ transition: 'stroke-dashoffset 600ms ease-out' }}
              />
            )}
            {situacion.conAlerta > 0 && (
              <circle
                cx="70"
                cy="70"
                r={DONUT_RADIUS}
                fill="none"
                stroke="var(--status-danger)"
                strokeWidth="14"
                strokeDasharray={DONUT_CIRCUMFERENCE}
                strokeDashoffset={alertaOffset}
                transform={`rotate(${alertaRotation} 70 70)`}
                onClick={() => navigate(rutaAlerta)}
                className="cursor-pointer"
                style={{ transition: 'stroke-dashoffset 600ms ease-out' }}
              />
            )}
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-sans text-2xl font-bold tabular-nums text-ink">
              {situacion.regularesPct}%
            </span>
            <span className="text-[11px] font-medium text-ink-secondary">
              Regulares
            </span>
          </div>
        </div>

        <div className="w-full min-w-0 space-y-3">
          <button
            type="button"
            onClick={() => navigate(rutaRegulares)}
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-md)] border border-edge bg-surface px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-surface-subtle/60"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand"
              />
              <span className="text-sm font-medium text-ink">Regulares</span>
            </div>
            <span className="font-mono text-sm font-semibold tabular-nums text-ink">
              {situacion.regulares} ({situacion.regularesPct}%)
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate(rutaAlerta)}
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-md)] border border-edge bg-surface px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-surface-subtle/60"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-danger"
              />
              <span className="text-sm font-medium text-ink">
                Con alerta de índice o permanencia
              </span>
            </div>
            <span className="font-mono text-sm font-semibold tabular-nums text-danger">
              {situacion.conAlerta} ({situacion.conAlertaPct}%)
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
