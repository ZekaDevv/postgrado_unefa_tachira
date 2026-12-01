import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { Card } from '../../../../components/ui/Card'
import { ProgressBar } from '../../../../components/ui/ProgressBar'

export function InvestigacionPipelineCard({ etapas }) {
  const totalExpedientes = etapas.reduce((sum, item) => sum + item.conteo, 0)

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge px-6 py-4">
        <div>
          <h2 className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink">
            Flujo de Trabajos y Tesis de Grado
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Progresión actual desde la postulación de tema hasta el veredicto de
            defensa
          </p>
        </div>

        <span className="rounded-[var(--radius-sm)] border border-edge bg-surface-subtle px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-ink">
          {totalExpedientes} expedientes
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
        {etapas.map((etapa, index) => (
          <div key={etapa.id} className="relative flex items-stretch">
            <Link
              to={etapa.ruta}
              className="group flex w-full flex-col justify-between rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 p-4 transition-all duration-200 hover:border-accent hover:bg-surface"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">
                    {etapa.paso}
                  </span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-ink-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="font-sans text-3xl font-bold tabular-nums tracking-tight text-ink">
                    {etapa.conteo}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums text-accent">
                    {etapa.porcentaje}%
                  </span>
                </div>

                <p className="mt-1 text-xs text-ink-secondary">
                  {etapa.detalle}
                </p>
              </div>

              <div className="mt-4">
                <ProgressBar
                  value={etapa.porcentaje}
                  barClassName="bg-brand transition-all duration-500"
                />
              </div>
            </Link>

            {index < etapas.length - 1 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -right-3.5 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-edge bg-surface text-ink-secondary lg:flex"
              >
                <ArrowRight size={13} strokeWidth={1.75} />
              </span>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}
