import { BookOpen, Layers } from 'lucide-react'
import { cn } from '../../../../utils/cn'

export function PeriodosOfertaTabs({
  activeTab,
  onSelectTab,
  seccionesCount,
  cohortesCount,
}) {
  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      onSelectTab(activeTab === 'oferta' ? 'cohortes' : 'oferta')
    } else if (event.key === 'Home') {
      event.preventDefault()
      onSelectTab('oferta')
    } else if (event.key === 'End') {
      event.preventDefault()
      onSelectTab('cohortes')
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Vistas de Períodos y Oferta"
      onKeyDown={handleKeyDown}
      className="inline-flex flex-wrap gap-1 rounded-[var(--radius-lg)] border border-edge bg-surface p-1 shadow-xs"
    >
      <button
        id="tab-oferta"
        type="button"
        role="tab"
        aria-selected={activeTab === 'oferta'}
        aria-controls="panel-oferta"
        tabIndex={activeTab === 'oferta' ? 0 : -1}
        onClick={() => onSelectTab('oferta')}
        className={cn(
          'inline-flex items-center gap-2 rounded-[var(--radius-md)] px-3.5 py-2 text-sm font-medium transition-colors duration-150',
          activeTab === 'oferta'
            ? 'bg-brand text-on-brand shadow-xs'
            : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
        )}
      >
        <BookOpen size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>Oferta de Secciones</span>
        <span
          className={cn(
            'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
            activeTab === 'oferta'
              ? 'bg-on-brand/15 text-on-brand'
              : 'bg-surface-subtle text-ink-secondary',
          )}
        >
          {seccionesCount}
        </span>
      </button>

      <button
        id="tab-cohortes"
        type="button"
        role="tab"
        aria-selected={activeTab === 'cohortes'}
        aria-controls="panel-cohortes"
        tabIndex={activeTab === 'cohortes' ? 0 : -1}
        onClick={() => onSelectTab('cohortes')}
        className={cn(
          'inline-flex items-center gap-2 rounded-[var(--radius-md)] px-3.5 py-2 text-sm font-medium transition-colors duration-150',
          activeTab === 'cohortes'
            ? 'bg-brand text-on-brand shadow-xs'
            : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
        )}
      >
        <Layers size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>Cohortes del Período</span>
        <span
          className={cn(
            'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
            activeTab === 'cohortes'
              ? 'bg-on-brand/15 text-on-brand'
              : 'bg-surface-subtle text-ink-secondary',
          )}
        >
          {cohortesCount}
        </span>
      </button>
    </div>
  )
}
