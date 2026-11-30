import { cn } from '../../utils/cn'

export function Label({
  className,
  required = false,
  children,
  ref,
  ...props
}) {
  return (
    <label
      ref={ref}
      className={cn('block text-sm font-medium text-ink', className)}
      {...props}
    >
      {children}
      {required && (
        <span aria-hidden="true" className="ml-1 text-danger">
          *
        </span>
      )}
    </label>
  )
}
