import { useState } from 'react'
import { cn } from '../../../../utils/cn'

const METRICA_BARRAS = [
  {
    key: 'participantes',
    label: 'Participantes',
    valueKey: 'participantesActivos',
    pctKey: 'participantesPct',
    barClass: 'bg-brand',
  },
  {
    key: 'investigaciones',
    label: 'Investigaciones',
    valueKey: 'investigacionesActivas',
    pctKey: 'investigacionesPct',
    barClass: 'bg-accent',
  },
  {
    key: 'tutores',
    label: 'Tutores',
    valueKey: 'tutoresDisponibles',
    pctKey: 'tutoresPct',
    barClass: 'bg-ink-muted',
  },
]

export function ProgramasComparativa({
  programasComparativa,
  nivelFilter,
  isReady,
}) {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section
      aria-labelledby="programas-comparativa-heading"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-edge px-6 py-4">
        <h2
          id="programas-comparativa-heading"
          className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink"
        >
          Programas de Postgrado
        </h2>

        <div className="flex flex-wrap items-center gap-4 text-xs text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-[2px] bg-brand"
              aria-hidden="true"
            />
            Participantes activos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-[2px] bg-accent"
              aria-hidden="true"
            />
            Investigaciones activas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-[2px] bg-ink-muted"
              aria-hidden="true"
            />
            Tutores disponibles
          </span>
        </div>
      </div>

      <div className="divide-y divide-edge">
        {programasComparativa.map((programa) => {
          const isHovered = hoveredId === programa.id
          const isMutedByNivel =
            nivelFilter !== 'Todos' && !programa.enFiltroNivel

          return (
            <div
              key={programa.id}
              onMouseEnter={() => setHoveredId(programa.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={cn(
                'grid grid-cols-1 gap-4 px-6 py-4 transition-all duration-200 lg:grid-cols-12 lg:items-center',
                isHovered && 'bg-surface-subtle/60',
                isMutedByNivel && !isHovered && 'opacity-45',
              )}
            >
              <div className="lg:col-span-5">
                <p className="text-sm font-medium leading-snug text-ink">
                  {programa.nombre}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {programa.nivel}
                </p>
              </div>

              <div className="space-y-2 lg:col-span-7">
                {METRICA_BARRAS.map((metrica) => {
                  const valor = programa[metrica.valueKey]
                  const pct = isReady ? programa[metrica.pctKey] : 0

                  return (
                    <div
                      key={metrica.key}
                      className="grid grid-cols-[104px_1fr_32px] items-center gap-3"
                    >
                      <span className="text-xs text-ink-secondary">
                        {metrica.label}
                      </span>

                      <div className="h-1.5 w-full overflow-hidden rounded-[var(--radius-xs)] bg-surface-subtle">
                        <div
                          className={cn(
                            'h-full rounded-[var(--radius-xs)] transition-all duration-700 ease-out',
                            metrica.barClass,
                          )}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <span className="text-right font-mono text-xs font-semibold tabular-nums text-ink">
                        {valor}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
