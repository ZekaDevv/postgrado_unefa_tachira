import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'

const VARIANT_CLASSES = {
  primary: 'bg-brand text-on-brand hover:bg-brand-hover shadow-xs',
  accent: 'bg-accent text-on-accent hover:bg-accent-hover shadow-xs',
  secondary:
    'border border-edge-strong bg-surface text-ink hover:bg-surface-subtle shadow-xs',
  ghost:
    'bg-transparent text-ink-secondary hover:bg-surface-subtle hover:text-ink',
  danger: 'bg-danger text-on-brand hover:bg-danger/90 shadow-xs',
}

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-9.5 px-4 text-sm',
  lg: 'h-11 px-5 text-sm',
  icon: 'h-9.5 w-9.5 p-0',
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  isLoading = false,
  disabled = false,
  className,
  children,
  ref,
  ...props
}) {
  const isDisabled = disabled || isLoading

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading ? true : undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60',
        VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] ?? SIZE_CLASSES.md,
        className,
      )}
      {...props}
    >
      {isLoading && (
        <Loader2
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 animate-spin"
        />
      )}
      {children}
    </button>
  )
}
