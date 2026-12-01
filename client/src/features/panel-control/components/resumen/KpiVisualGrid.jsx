import { Award, BookOpen, GraduationCap, Users } from 'lucide-react'
import { Card } from '../../../../components/ui/Card'
import { ProgressBar } from '../../../../components/ui/ProgressBar'
import { cn } from '../../../../utils/cn'

const KPI_STYLE_BY_ID = {
  'participantes-activos': {
    icon: Users,
    iconBgClass: 'bg-brand-subtle text-brand',
    barClass: 'bg-brand',
  },
  'proyectos-investigacion': {
    icon: BookOpen,
    iconBgClass: 'bg-accent-subtle text-accent',
    barClass: 'bg-accent',
  },
  'planta-docente': {
    icon: GraduationCap,
    iconBgClass: 'bg-success-bg text-success',
    barClass: 'bg-success',
  },
  'indice-academico': {
    icon: Award,
    iconBgClass: 'bg-info-bg text-info',
    barClass: 'bg-info',
  },
}

export function KpiVisualGrid({ kpis }) {
  return (
    <section
      aria-label="Indicadores visuales principales"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {kpis.map((kpi) => {
        const styleCfg =
          KPI_STYLE_BY_ID[kpi.id] ?? KPI_STYLE_BY_ID['participantes-activos']
        const Icon = styleCfg.icon

        return (
          <Card
            key={kpi.id}
            className="flex flex-col justify-between p-5 transition-colors duration-200 hover:border-edge-strong"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  {kpi.titulo}
                </p>
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)]',
                    styleCfg.iconBgClass,
                  )}
                >
                  <Icon size={18} strokeWidth={1.75} />
                </span>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-sans text-3xl font-bold tabular-nums tracking-tight text-ink">
                  {kpi.valorPrincipal}
                </span>
                <span className="text-xs font-medium text-ink-secondary">
                  {kpi.unidad}
                </span>
              </div>

              <p className="mt-1.5 text-xs tabular-nums text-ink-secondary">
                {kpi.subtitulo}
              </p>
            </div>

            <div className="mt-4 space-y-1.5 pt-2">
              <ProgressBar
                value={kpi.progresoPct}
                barClassName={styleCfg.barClass}
              />
              <p className="font-mono text-[11px] font-medium tabular-nums text-ink-secondary">
                {kpi.progresoLabel}
              </p>
            </div>
          </Card>
        )
      })}
    </section>
  )
}
