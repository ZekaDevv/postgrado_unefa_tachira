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

  const tabs = [
    {
      id: 'oferta',
      panelId: 'panel-oferta',
      label: 'Oferta de Secciones',
      count: seccionesCount,
      icon: BookOpen,
    },
    {
      id: 'cohortes',
      panelId: 'panel-cohortes',
      label: 'Cohortes del Período',
      count: cohortesCount,
      icon: Layers,
    },
  ]

  return (
    <div
      role="tablist"
      aria-label="Vistas del programa académico"
      onKeyDown={handleKeyDown}
      className="flex flex-wrap gap-2 border-b border-edge pb-3"
    >
      {tabs.map((tab) => {
        const active = activeTab === tab.id
        const Icon = tab.icon
        return (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={tab.panelId}
            tabIndex={active ? 0 : -1}
            onClick={() => onSelectTab(tab.id)}
            className={cn(
              'inline-flex items-center gap-2 rounded-[var(--radius-md)] border px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150',
              active
                ? 'border-brand bg-brand text-on-brand'
                : 'border-edge bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
            )}
          >
            <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>{tab.label}</span>
            <span
              className={cn(
                'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
                active
                  ? 'bg-on-brand/20 text-on-brand'
                  : 'bg-surface-subtle text-ink-secondary',
              )}
            >
              {tab.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
