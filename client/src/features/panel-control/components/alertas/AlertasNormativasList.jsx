import { ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Button } from '../../../../components/ui/Button'
import { cn } from '../../../../utils/cn'
import { ALERTA_CATEGORIAS } from '../../constants/panelControlConstants'

export function AlertasNormativasList({
  categoriaFilter,
  onCategoriaChange,
  conteoPorCategoria,
  alertas,
  onConsultarCedula,
}) {
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="alertas-normativas-heading"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="border-b border-edge px-6 py-4">
        <h2
          id="alertas-normativas-heading"
          className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink"
        >
          Alertas Normativas
        </h2>
      </div>

      <div
        role="group"
        aria-label="Filtrar alertas por categoría normativa"
        className="grid grid-cols-2 border-b border-edge sm:grid-cols-4"
      >
        {ALERTA_CATEGORIAS.map((cat, index) => {
          const active = categoriaFilter === cat.id
          const count = conteoPorCategoria[cat.id] ?? 0
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={active}
              onClick={() => onCategoriaChange(cat.id)}
              className={cn(
                'flex flex-col items-start justify-between gap-1.5 border-edge px-4 py-4 text-left transition-all duration-300',
                index % 2 === 0 && 'border-r sm:border-r',
                index < 2 && 'border-b sm:border-b-0',
                index < ALERTA_CATEGORIAS.length - 1 && 'sm:border-r',
                active
                  ? 'bg-brand text-on-brand'
                  : 'bg-surface text-ink hover:bg-surface-subtle',
              )}
            >
              <span
                className={cn(
                  'text-xs font-semibold leading-snug',
                  active ? 'text-on-brand/90' : 'text-ink-secondary',
                )}
              >
                {cat.label}
              </span>
              <span
                className={cn(
                  'font-sans text-2xl font-bold tabular-nums tracking-tight',
                  active ? 'text-on-brand' : 'text-ink',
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
          Sin incidencias en esta categoría.
        </div>
      ) : (
        <div className="divide-y divide-edge">
          {alertas.map((alerta) => (
            <article
              key={alerta.id}
              className="flex flex-col gap-4 px-6 py-5 transition-all duration-300 hover:bg-surface-subtle/45 xl:flex-row xl:items-center xl:justify-between"
            >
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-wider text-ink-secondary">
                    {alerta.categoria}
                  </span>
                  <span aria-hidden="true" className="text-ink-secondary">
                    ·
                  </span>
                  <span
                    className={cn(
                      'tabular-nums',
                      alerta.prioridad === 'Alta'
                        ? 'font-bold text-ink'
                        : 'font-semibold text-ink-secondary',
                    )}
                  >
                    Prioridad {alerta.prioridad}
                  </span>
                </div>

                <h3 className="text-base font-semibold leading-snug text-ink">
                  {alerta.titulo}
                </h3>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {alerta.detalle}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-sm">
                  <span className="font-semibold text-ink">
                    {alerta.nombreCompleto}
                  </span>
                  <span className="font-mono text-xs font-medium tabular-nums text-ink-secondary">
                    {alerta.cedula}
                  </span>
                  <span aria-hidden="true" className="text-ink-secondary">
                    ·
                  </span>
                  <span className="text-ink-secondary">{alerta.programa}</span>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5 xl:flex-col xl:items-stretch">
                {alerta.cedula && alerta.cedula !== '—' && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onConsultarCedula(alerta.cedula)}
                  >
                    Ficha 360°
                  </Button>
                )}

                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate(alerta.rutaDestino)}
                >
                  <span>Ir al expediente</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
