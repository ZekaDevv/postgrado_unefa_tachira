import { cn } from '../../utils/cn'

export function Select({ className, error = false, children, ref, ...props }) {
  const ariaInvalid = props['aria-invalid'] ?? (error ? true : undefined)

  return (
    <select
      ref={ref}
      aria-invalid={ariaInvalid}
      className={cn(
        'h-10 w-full rounded-[var(--radius-md)] border bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-ink-muted disabled:opacity-70',
        error
          ? 'border-danger focus-visible:border-danger'
          : 'border-edge-strong focus-visible:border-accent',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  )
}
