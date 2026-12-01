import { cn } from '../../../../utils/cn'

export function SectionTabs({ tabs, activeTab, onChange, ariaLabel }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center gap-1 rounded-[var(--radius-lg)] border border-edge bg-surface p-1 shadow-[var(--shadow-xs)]"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = tab.id === activeTab
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              isActive
                ? 'bg-brand text-on-brand shadow-[var(--shadow-xs)]'
                : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
            )}
          >
            {Icon && (
              <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={cn(
                  'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
                  isActive
                    ? 'bg-on-brand/15 text-on-brand'
                    : 'bg-surface-subtle text-ink-muted',
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
