import { cn } from '../../utils/cn'

export function Card({ className, children, ref, ...props }) {
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ref, ...props }) {
  return (
    <div
      ref={ref}
      className={cn('flex flex-col gap-1.5 px-6 pt-6', className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ref, ...props }) {
  return (
    <h3
      ref={ref}
      className={cn(
        'font-sans text-base font-semibold tracking-tight text-ink',
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  )
}

export function CardDescription({ className, children, ref, ...props }) {
  return (
    <p
      ref={ref}
      className={cn('text-sm text-ink-secondary', className)}
      {...props}
    >
      {children}
    </p>
  )
}

export function CardContent({ className, children, ref, ...props }) {
  return (
    <div ref={ref} className={cn('px-6 py-5', className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ref, ...props }) {
  return (
    <div
      ref={ref}
      className={cn('flex items-center px-6 pb-6', className)}
      {...props}
    >
      {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Title = CardTitle
Card.Description = CardDescription
Card.Content = CardContent
Card.Footer = CardFooter
