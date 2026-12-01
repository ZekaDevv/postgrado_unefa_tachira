import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
} from 'lucide-react'
import { cn } from '../../../../utils/cn'
import {
  ALERTAS_FILTER_BLOCKS,
  ALERTA_SEVERIDADES,
} from '../../constants/panelControlConstants'

const BLOCK_ICONS = {
  todas: Layers,
  critica: AlertCircle,
  preventiva: AlertTriangle,
  tramite: Clock,
  atendida: CheckCircle2,
}

export function AlertasFilterBar({
  severidadFilter,
  onFilterChange,
  conteos,
}) {
  return (
    <section
      aria-label="Filtrar alertas por severidad normativa"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
    >
      {ALERTAS_FILTER_BLOCKS.map((block) => {
        const active = severidadFilter === block.id
        const count = conteos[block.id] ?? 0
        const sevCfg = block.severidad
          ? ALERTA_SEVERIDADES[block.severidad]
          : null
        const Icon = BLOCK_ICONS[block.id] ?? Layers

        return (
          <button
            key={block.id}
            type="button"
            aria-pressed={active}
            onClick={() => onFilterChange(block.id)}
            className={cn(
              'flex flex-col justify-between rounded-[var(--radius-lg)] border p-4 text-left transition-all duration-200',
              active
                ? sevCfg
                  ? `${sevCfg.activeFilterClass} shadow-xs`
                  : 'border-brand bg-brand text-on-brand shadow-xs'
                : 'border-edge bg-surface text-ink hover:border-edge-strong hover:bg-surface-subtle/60',
            )}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span
                className={cn(
                  'text-xs font-semibold leading-tight',
                  active
                    ? sevCfg
                      ? sevCfg.accentTextClass
                      : 'text-on-brand'
                    : 'text-ink-secondary',
                )}
              >
                {block.label}
              </span>

              <Icon
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className={cn(
                  'shrink-0',
                  active
                    ? sevCfg
                      ? sevCfg.accentTextClass
                      : 'text-on-brand'
                    : sevCfg
                      ? sevCfg.accentTextClass
                      : 'text-ink-secondary',
                )}
              />
            </div>

            <span
              className={cn(
                'mt-3 font-sans text-2xl font-bold tabular-nums tracking-tight',
                active
                  ? sevCfg
                    ? sevCfg.accentTextClass
                    : 'text-on-brand'
                  : 'text-ink',
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </section>
  )
}
