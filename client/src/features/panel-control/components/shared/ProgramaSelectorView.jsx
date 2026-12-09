import { ArrowRight, BookOpen, GraduationCap } from 'lucide-react'
import { PROGRAMAS_POR_NIVEL } from '../../constants/panelControlConstants'

export function ProgramaSelectorView({
  titulo,
  cards,
  onSelectPrograma,
}) {
  const countByNombre = new Map(
    cards.map((item) => [item.nombre, item.participantesActivos]),
  )

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6">
      <header className="border-b border-edge pb-4">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {titulo}
        </h1>
      </header>

      <div className="space-y-6">
        {PROGRAMAS_POR_NIVEL.map((grupo) => {
          const isDoctorado = grupo.nivel === 'Doctorados'
          const Icon = isDoctorado ? GraduationCap : BookOpen

          return (
            <section key={grupo.nivel} className="space-y-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                {grupo.nivel}
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {grupo.programas.map((programa) => {
                  const activos = countByNombre.get(programa.nombre) ?? 0
                  return (
                    <button
                      key={programa.id}
                      type="button"
                      onClick={() => onSelectPrograma(programa.nombre)}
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

                      <div className="mt-4 space-y-2">
                        <p className="text-base font-semibold leading-snug text-ink">
                          {programa.nombre}
                        </p>
                        <p className="font-mono text-xs font-medium tabular-nums text-ink-secondary">
                          {activos} participantes activos
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
