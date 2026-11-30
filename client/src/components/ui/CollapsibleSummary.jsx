import { BarChart3, ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

export function CollapsibleSummary({
  panelId,
  ariaLabel,
  title,
  collapsedText,
  isOpen,
  onToggle,
  children,
  className,
}) {
  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        'overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs',
        className,
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-150 hover:bg-surface-subtle/60"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            <BarChart3
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="text-accent"
            />
            <span>{title}</span>
          </span>

          {!isOpen && collapsedText && (
            <span className="text-xs text-ink-muted tabular-nums">
              {collapsedText}
            </span>
          )}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-ink-secondary">
          <span>{isOpen ? 'Ocultar' : 'Mostrar'}</span>
          <ChevronDown
            size={14}
            strokeWidth={1.75}
            aria-hidden="true"
            className={cn(
              'transition-transform duration-200',
              isOpen && 'rotate-180',
            )}
          />
        </span>
      </button>

      {isOpen && (
        <div
          id={panelId}
          className="grid grid-cols-2 divide-x divide-y divide-edge border-t border-edge sm:grid-cols-4 sm:divide-y-0"
        >
          {children}
        </div>
      )}
    </section>
  )
}
