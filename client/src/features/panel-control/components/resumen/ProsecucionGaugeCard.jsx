import { cn } from '../../../../utils/cn'
import { NIVEL_FILTROS } from '../../constants/panelControlConstants'

const GAUGE_RADIUS = 74
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS

export function ProsecucionGaugeCard({
  nivelFilter,
  onNivelChange,
  porcentaje,
  investigacionesTotal,
  indiceAcademicoPromedio,
  tutoresDisponibles,
  personalDocenteActivo,
  isReady,
  className,
}) {
  const safePct = Math.max(0, Math.min(100, porcentaje))
  const targetOffset = GAUGE_CIRCUMFERENCE * (1 - safePct / 100)
  const strokeOffset = isReady ? targetOffset : GAUGE_CIRCUMFERENCE
  const indiceLabel =
    indiceAcademicoPromedio > 0
      ? indiceAcademicoPromedio.toFixed(2).replace('.', ',')
      : '—'

  return (
    <section
      aria-labelledby="prosecucion-heading"
      className={cn(
        'flex flex-col justify-between rounded-[var(--radius-lg)] border border-edge bg-surface',
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge px-6 py-4">
        <h2
          id="prosecucion-heading"
          className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted"
        >
          Prosecución Investigativa
        </h2>

        <div
          role="group"
          aria-label="Filtrar indicadores por nivel académico"
          className="inline-flex rounded-[var(--radius-md)] border border-edge bg-surface-subtle p-0.5"
        >
          {NIVEL_FILTROS.map((filtro) => {
            const active = nivelFilter === filtro.id
            return (
              <button
                key={filtro.id}
                type="button"
                aria-pressed={active}
                onClick={() => onNivelChange(filtro.id)}
                className={cn(
                  'rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-medium transition-colors duration-150',
                  active
                    ? 'border border-edge-strong/70 bg-surface text-ink shadow-xs'
                    : 'border border-transparent text-ink-secondary hover:text-ink',
                )}
              >
                {filtro.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 py-8">
        <div className="relative flex h-44 w-44 items-center justify-center">
          <svg
            viewBox="0 0 180 180"
            className="h-full w-full -rotate-90"
            role="img"
            aria-label={`Prosecución investigativa: ${safePct} por ciento`}
          >
            <circle
              cx="90"
              cy="90"
              r="63"
              fill="none"
              strokeWidth="1"
              className="stroke-edge opacity-75"
            />
            <circle
              cx="90"
              cy="90"
              r={GAUGE_RADIUS}
              fill="none"
              strokeWidth="6"
              className="stroke-edge"
            />
            <circle
              cx="90"
              cy="90"
              r={GAUGE_RADIUS}
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={GAUGE_CIRCUMFERENCE}
              strokeDashoffset={strokeOffset}
              className="stroke-brand transition-[stroke-dashoffset] duration-700 ease-out"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-sans text-4xl font-semibold tabular-nums tracking-tight text-ink">
              {safePct}%
            </span>
            <span className="mt-1 text-xs font-medium text-ink-secondary">
              Avance promedio
            </span>
            <span className="mt-0.5 font-mono text-[11px] tabular-nums text-ink-muted">
              {investigacionesTotal} expedientes
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-edge border-t border-edge">
        <div className="px-6 py-4">
          <p className="text-xs font-medium text-ink-muted">Índice Promedio</p>
          <p className="mt-1 flex items-baseline gap-1 font-sans text-xl font-semibold tabular-nums text-ink">
            <span>{indiceLabel}</span>
            <span className="text-xs font-normal text-ink-muted">/ 20</span>
          </p>
        </div>

        <div className="px-6 py-4">
          <p className="text-xs font-medium text-ink-muted">
            Tutores Disponibles
          </p>
          <p className="mt-1 flex items-baseline gap-1.5 font-sans text-xl font-semibold tabular-nums text-ink">
            <span>{tutoresDisponibles}</span>
            <span className="text-xs font-normal text-ink-muted">
              de {personalDocenteActivo} activos
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
