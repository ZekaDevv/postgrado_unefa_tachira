import { cn } from '../../utils/cn'

export function Textarea({
  className,
  error = false,
  rows = 3,
  ref,
  ...props
}) {
  const ariaInvalid = props['aria-invalid'] ?? (error ? true : undefined)

  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={ariaInvalid}
      className={cn(
        'w-full rounded-[var(--radius-md)] border bg-surface px-3 py-2 text-sm text-ink shadow-xs transition-colors duration-150 placeholder:text-ink-muted disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-ink-muted disabled:opacity-70',
        error
          ? 'border-danger focus-visible:border-danger'
          : 'border-edge-strong focus-visible:border-accent',
        className,
      )}
      {...props}
    />
  )
}
