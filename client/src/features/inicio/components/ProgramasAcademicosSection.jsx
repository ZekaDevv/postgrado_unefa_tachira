import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '../../../utils/cn'
import { PANEL_CONTROL_PATHS } from '../../layout/constants/navigation'
import { PROGRAMAS_NUCLEO_TACHIRA } from '../constants/inicioCatalog'

export function ProgramasAcademicosSection() {
  return (
    <section
      aria-labelledby="inicio-programas-title"
      className="panel-enter panel-delay-1 space-y-4"
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id="inicio-programas-title"
          className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink"
        >
          Programas Académicos — Núcleo Táchira
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {PROGRAMAS_NUCLEO_TACHIRA.map((programa) => {
          const Icon = programa.icon
          const isDoctorado = programa.nivel === 'Doctorado'
          const destination = `${PANEL_CONTROL_PATHS.resumenEjecutivo}?programa=${encodeURIComponent(programa.nombre)}`

          return (
            <Link
              key={programa.id}
              to={destination}
              className={cn(
                'group flex flex-col justify-between rounded-[var(--radius-lg)] border border-edge bg-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-edge-strong hover:shadow-sm',
                isDoctorado
                  ? 'border-t-2 border-t-brand lg:col-span-3'
                  : 'lg:col-span-2',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border transition-colors duration-200',
                    isDoctorado
                      ? 'border-brand/15 bg-brand-subtle text-brand group-hover:bg-brand group-hover:text-on-brand dark:text-accent dark:group-hover:text-on-brand'
                      : 'border-edge bg-surface-subtle text-ink-secondary group-hover:border-accent/30 group-hover:bg-accent-subtle group-hover:text-accent',
                  )}
                >
                  <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                </span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-ink-muted opacity-55 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
                />
              </div>

              <div className="mt-4">
                <p
                  className={cn(
                    'text-[11px] font-semibold uppercase tracking-[0.14em]',
                    isDoctorado
                      ? 'text-brand dark:text-accent'
                      : 'text-ink-muted opacity-75',
                  )}
                >
                  {programa.nivel}
                </p>
                <h3 className="mt-1.5 font-sans text-base font-semibold leading-snug text-ink transition-colors duration-150 group-hover:text-accent">
                  {programa.nombre}
                </h3>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
