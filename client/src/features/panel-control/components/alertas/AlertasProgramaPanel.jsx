import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { cn } from '../../../../utils/cn'
import { ALERTAS_TABS } from '../../constants/panelControlConstants'
import { buildRutaConPrograma } from '../../utils/panelControlNavigation'

export function AlertasProgramaPanel({
  activeTab,
  onTabChange,
  conteosTab,
  alertas,
  programaSeleccionado,
}) {
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="alertas-programa-heading"
      className="w-full min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="border-b border-edge px-5 py-4">
        <h2
          id="alertas-programa-heading"
          className="font-serif text-[1.25rem] font-semibold tracking-tight text-ink"
        >
          Alertas del Programa
        </h2>
      </div>

      <div
        role="tablist"
        aria-label="Categorías de alertas normativas"
        className="flex flex-wrap gap-2 border-b border-edge bg-surface-subtle/40 px-5 py-3"
      >
        {ALERTAS_TABS.map((tab) => {
          const active = activeTab === tab.id
          const count = conteosTab[tab.id] ?? 0
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-[var(--radius-md)] border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150',
                active
                  ? 'border-brand bg-brand text-on-brand'
                  : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs tabular-nums',
                  active
                    ? 'bg-on-brand/20 text-on-brand'
                    : 'bg-surface-subtle text-ink',
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {alertas.length === 0 ? (
        <div className="px-6 py-12 text-center text-sm text-ink-secondary">
          Sin alertas en esta categoría.
        </div>
      ) : (
        <div className="divide-y divide-edge">
          {alertas.map((alerta) => (
            <button
              key={alerta.id}
              type="button"
              onClick={() =>
                navigate(
                  buildRutaConPrograma(
                    alerta.rutaDestino,
                    alerta.omitPrograma ? null : programaSeleccionado,
                  ),
                )
              }
              className={cn(
                'group flex w-full flex-col gap-3 px-5 py-4 text-left transition-colors duration-150 hover:bg-surface-subtle/60 sm:flex-row sm:items-center sm:justify-between',
                alerta.critica && 'border-l-4 border-l-danger',
              )}
            >
              <div className="min-w-0 flex-1 space-y-1">
                <h3 className="text-sm font-semibold text-ink">
                  {alerta.titulo}
                </h3>
                <p className="text-xs font-medium text-ink-secondary">
                  {alerta.participanteNombre}
                </p>
                <p
                  className={cn(
                    'text-xs tabular-nums',
                    alerta.critica
                      ? 'font-semibold text-danger'
                      : 'text-ink-secondary',
                  )}
                >
                  {alerta.detalle}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-ink transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-on-brand sm:self-center">
                <span>Ir al módulo</span>
                <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
