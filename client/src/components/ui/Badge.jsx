import { cn } from '../../utils/cn'

export function Badge({
  dotClassName,
  icon: Icon,
  className,
  children,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 text-xs font-medium whitespace-nowrap',
        className,
      )}
      {...props}
    >
      {dotClassName && (
        <span
          aria-hidden="true"
          className={cn('h-1.5 w-1.5 shrink-0 rounded-full', dotClassName)}
        />
      )}
      {Icon && (
        <Icon
          size={12}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0"
        />
      )}
      <span>{children}</span>
    </span>
  )
}
