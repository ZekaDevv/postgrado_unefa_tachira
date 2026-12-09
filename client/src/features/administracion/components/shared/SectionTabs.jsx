import { cn } from '../../../../utils/cn'

export function SectionTabs({ tabs, activeTab, onChange, ariaLabel }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-6 border-b border-edge"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              '-mb-px inline-flex cursor-pointer items-center gap-2 border-b-2 pb-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              isActive
                ? 'border-brand font-semibold text-ink'
                : 'border-transparent font-medium text-ink-secondary hover:border-edge-strong hover:text-ink',
            )}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                ({tab.count})
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
