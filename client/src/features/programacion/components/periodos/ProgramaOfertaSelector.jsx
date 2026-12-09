import { ArrowRight, BookOpen, GraduationCap } from 'lucide-react'

export function ProgramaOfertaSelector({ programasResumen, onSelectPrograma }) {
  const grupos = [
    {
      nivel: 'Doctorados',
      icon: GraduationCap,
      items: programasResumen.filter((p) => p.nivel === 'Doctorado'),
    },
    {
      nivel: 'Maestrías',
      icon: BookOpen,
      items: programasResumen.filter((p) => p.nivel === 'Maestría'),
    },
  ]

  return (
    <div className="space-y-6">
      {grupos.map((grupo) => {
        const Icon = grupo.icon
        return (
          <section key={grupo.nivel} className="space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              {grupo.nivel}
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {grupo.items.map((programa) => (
                <button
                  key={programa.id}
                  type="button"
                  onClick={() => onSelectPrograma(programa.id)}
                  className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-edge bg-surface p-5 text-left transition-all duration-200 hover:border-brand hover:bg-surface-subtle/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-brand-subtle text-brand"
                    >
                      <Icon size={18} strokeWidth={1.75} />
                    </span>

                    <ArrowRight
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-ink-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand"
                    />
                  </div>

                  <div className="mt-4 space-y-1.5">
                    <p className="text-base font-semibold leading-snug text-ink">
                      {programa.nombre}
                    </p>
                    <p className="font-mono text-xs font-medium tabular-nums text-ink-secondary">
                      {programa.seccionesCount}{' '}
                      {programa.seccionesCount === 1 ? 'sección' : 'secciones'}{' '}
                      · {programa.cohortesCount}{' '}
                      {programa.cohortesCount === 1 ? 'cohorte' : 'cohortes'}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
