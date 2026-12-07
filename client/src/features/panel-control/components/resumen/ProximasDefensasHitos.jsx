import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { buildRutaConPrograma } from '../../utils/panelControlNavigation'

export function ProximasDefensasHitos({ hitos, programaSeleccionado }) {
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="proximas-defensas-heading"
      className="w-full overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="border-b border-edge px-6 py-4">
        <h2
          id="proximas-defensas-heading"
          className="font-serif text-[1.25rem] font-semibold tracking-tight text-ink"
        >
          Próximas Defensas o Hitos del Programa
        </h2>
      </div>

      {hitos.length === 0 ? (
        <div className="px-6 py-8 text-center text-sm text-ink-secondary">
          Sin trabajos activos en este programa.
        </div>
      ) : (
        <div className="divide-y divide-edge">
          {hitos.map((hito) => (
            <button
              key={hito.id}
              type="button"
              onClick={() =>
                navigate(
                  buildRutaConPrograma(hito.rutaDestino, programaSeleccionado),
                )
              }
              className="group flex w-full flex-col gap-2 px-6 py-3.5 text-left transition-colors duration-150 hover:bg-surface-subtle/60 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums text-ink-secondary">
                    {hito.fechaLabel}
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    {hito.participanteNombre}
                  </span>
                  <span className="rounded-[var(--radius-xs)] border border-edge bg-surface-subtle px-2 py-0.5 text-xs font-medium text-ink-secondary">
                    {hito.estado}
                  </span>
                </div>
                <p className="truncate text-xs text-ink-secondary">
                  {hito.titulo}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand transition-colors group-hover:text-accent">
                <span>Ver en Investigación</span>
                <ArrowRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
