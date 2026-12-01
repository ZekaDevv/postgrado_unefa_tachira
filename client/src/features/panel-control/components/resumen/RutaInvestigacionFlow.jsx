import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '../../../../utils/cn'

export function RutaInvestigacionFlow({ rutaInvestigacion, isReady }) {
  const [hoveredStepId, setHoveredStepId] = useState(null)
  const { totalFlujo, steps } = rutaInvestigacion

  return (
    <section
      aria-labelledby="ruta-investigacion-heading"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge px-6 py-4">
        <h2
          id="ruta-investigacion-heading"
          className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink"
        >
          Ruta de Investigación
        </h2>
        <span className="font-mono text-xs tabular-nums text-ink-muted">
          {totalFlujo} registros en flujo
        </span>
      </div>

      <div className="grid grid-cols-1 divide-y divide-edge sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
        {steps.map((step, index) => {
          const isHovered = hoveredStepId === step.id
          const hasHover = hoveredStepId !== null
          const widthPct = isReady ? step.porcentaje : 0

          return (
            <div
              key={step.id}
              className={cn(
                'relative flex flex-col border-edge sm:border-b lg:border-b-0',
                index < steps.length - 1 && 'lg:border-r',
                index % 2 === 0 && 'sm:border-r lg:border-r',
                index >= 2 && 'sm:border-b-0',
              )}
            >
              <Link
                to={step.ruta}
                onMouseEnter={() => setHoveredStepId(step.id)}
                onMouseLeave={() => setHoveredStepId(null)}
                onFocus={() => setHoveredStepId(step.id)}
                onBlur={() => setHoveredStepId(null)}
                className={cn(
                  'group flex flex-1 flex-col justify-between p-6 transition-all duration-200',
                  isHovered
                    ? 'bg-surface-subtle/70'
                    : hasHover
                      ? 'opacity-70'
                      : 'hover:bg-surface-subtle/40',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-ink-muted">
                    {step.orden}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-xs font-semibold tabular-nums transition-colors duration-200',
                      isHovered ? 'text-accent' : 'text-ink-muted',
                    )}
                  >
                    {step.porcentaje}%
                  </span>
                </div>

                <div className="my-5">
                  <p className="text-sm font-medium text-ink">{step.titulo}</p>
                  <p
                    className={cn(
                      'mt-2 font-sans text-3xl font-semibold tabular-nums tracking-tight transition-colors duration-200',
                      isHovered ? 'text-brand' : 'text-ink',
                    )}
                  >
                    {step.cantidad}
                  </p>
                  <p className="mt-1 text-xs tabular-nums text-ink-secondary">
                    {step.detalle}
                  </p>
                </div>

                <div className="h-1 w-full overflow-hidden rounded-[var(--radius-xs)] bg-surface-subtle">
                  <div
                    className={cn(
                      'h-full rounded-[var(--radius-xs)] transition-all duration-700 ease-out',
                      isHovered ? 'bg-accent' : 'bg-brand',
                    )}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </Link>

              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -right-3 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-edge bg-surface text-ink-muted lg:flex"
                >
                  <ChevronRight size={14} strokeWidth={1.75} />
                </span>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
