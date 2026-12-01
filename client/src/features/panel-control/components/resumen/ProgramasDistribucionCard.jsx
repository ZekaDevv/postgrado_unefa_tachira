import { Card } from '../../../../components/ui/Card'
import { cn } from '../../../../utils/cn'

export function ProgramasDistribucionCard({ programas, nivelFilter }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge px-6 py-4">
        <h2 className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink">
          Distribución por Programa
        </h2>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-[2px] bg-brand"
              aria-hidden="true"
            />
            Participantes activos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-[2px] bg-accent"
              aria-hidden="true"
            />
            Trabajos de investigación
          </span>
        </div>
      </div>

      <div className="flex-1 divide-y divide-edge">
        {programas.map((prog) => {
          const isMuted = nivelFilter !== 'Todos' && !prog.enFiltroNivel
          return (
            <div
              key={prog.id}
              className={cn(
                'space-y-2.5 px-6 py-4 transition-opacity duration-200',
                isMuted && 'opacity-45 hover:opacity-100',
              )}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{prog.nombre}</p>
                <span className="text-xs font-medium text-ink-secondary">
                  {prog.nivel}
                </span>
              </div>

              <div className="space-y-2">
                <div className="grid grid-cols-[120px_1fr_32px] items-center gap-3">
                  <span className="text-xs text-ink-secondary">
                    Participantes
                  </span>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                    <div
                      className="h-full rounded-full bg-brand transition-all duration-500"
                      style={{ width: `${prog.participantesPct}%` }}
                    />
                  </div>
                  <span className="text-right font-mono text-xs font-semibold tabular-nums text-ink">
                    {prog.participantesActivos}
                  </span>
                </div>

                <div className="grid grid-cols-[120px_1fr_32px] items-center gap-3">
                  <span className="text-xs text-ink-secondary">
                    Investigaciones
                  </span>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-500"
                      style={{ width: `${prog.investigacionesPct}%` }}
                    />
                  </div>
                  <span className="text-right font-mono text-xs font-semibold tabular-nums text-ink">
                    {prog.trabajosInvestigacion}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
