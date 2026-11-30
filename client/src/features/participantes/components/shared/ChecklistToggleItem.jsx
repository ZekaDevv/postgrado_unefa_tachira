import { Check } from 'lucide-react'
import { cn } from '../../../../utils/cn'

export function ChecklistToggleItem({
  checked,
  label,
  onToggle,
  className,
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className={cn(
        'flex items-start gap-2.5 rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-xs transition-colors duration-150',
        checked
          ? 'border-success-border bg-success-bg/60 text-ink'
          : 'border-edge bg-surface text-ink-secondary hover:bg-surface-subtle/60',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border',
          checked
            ? 'border-success bg-success text-on-brand'
            : 'border-edge-strong bg-surface',
        )}
      >
        {checked && <Check size={11} strokeWidth={2.5} />}
      </span>
      <span className="leading-snug">{label}</span>
    </button>
  )
}
