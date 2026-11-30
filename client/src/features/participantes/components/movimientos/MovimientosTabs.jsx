import { ArrowLeftRight, Award } from 'lucide-react'
import { cn } from '../../../../utils/cn'

export function MovimientosTabs({
  activeTab,
  onSelectTab,
  pendientesCount,
  egresoCount,
}) {
  return (
    <div
      role="tablist"
      aria-label="Secciones de Movimientos y Egreso"
      className="inline-flex flex-wrap gap-1 rounded-[var(--radius-lg)] border border-edge bg-surface p-1 shadow-xs"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'movimientos'}
        onClick={() => onSelectTab('movimientos')}
        className={cn(
          'inline-flex items-center gap-2 rounded-[var(--radius-md)] px-3.5 py-2 text-sm font-medium transition-colors duration-150',
          activeTab === 'movimientos'
            ? 'bg-brand text-on-brand shadow-xs'
            : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
        )}
      >
        <ArrowLeftRight size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>Movimientos Académicos</span>
        <span
          className={cn(
            'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
            activeTab === 'movimientos'
              ? 'bg-on-brand/15 text-on-brand'
              : 'bg-warning-bg text-warning',
          )}
        >
          {pendientesCount} pend.
        </span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'egreso'}
        onClick={() => onSelectTab('egreso')}
        className={cn(
          'inline-flex items-center gap-2 rounded-[var(--radius-md)] px-3.5 py-2 text-sm font-medium transition-colors duration-150',
          activeTab === 'egreso'
            ? 'bg-brand text-on-brand shadow-xs'
            : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
        )}
      >
        <Award size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>Egreso y Grado</span>
        <span
          className={cn(
            'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
            activeTab === 'egreso'
              ? 'bg-on-brand/15 text-on-brand'
              : 'bg-surface-subtle text-ink-secondary',
          )}
        >
          {egresoCount}
        </span>
      </button>
    </div>
  )
}
