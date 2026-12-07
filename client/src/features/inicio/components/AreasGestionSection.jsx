import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { AREAS_GESTION_ACADEMICA } from '../constants/inicioCatalog'

export function AreasGestionSection() {
  return (
    <section
      aria-labelledby="inicio-areas-title"
      className="panel-enter panel-delay-2 space-y-4"
    >
      <h2
        id="inicio-areas-title"
        className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink"
      >
        Áreas de Gestión Académica
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {AREAS_GESTION_ACADEMICA.map((area) => {
          const Icon = area.icon

          return (
            <Link
              key={area.id}
              to={area.path}
              className="group flex items-start gap-3.5 rounded-[var(--radius-lg)] border border-edge bg-surface p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-edge-strong hover:shadow-sm"
            >
              <span className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface-subtle text-brand transition-colors duration-200 group-hover:border-accent/30 group-hover:bg-accent-subtle group-hover:text-accent dark:text-accent">
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-sans text-sm font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                    {area.titulo}
                  </h3>
                  <ChevronRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-ink-muted opacity-50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                  />
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary opacity-80">
                  {area.descripcion}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
