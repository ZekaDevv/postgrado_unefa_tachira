import { AlertCircle } from 'lucide-react'
import { cn } from '../../utils/cn'

export function FieldError({ id, message, iconSize = 13, className }) {
  if (!message) return null

  return (
    <p
      id={id}
      role="alert"
      className={cn(
        'mt-1 flex items-center gap-1.5 text-xs text-danger',
        className,
      )}
    >
      <AlertCircle
        size={iconSize}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0"
      />
      <span>{message}</span>
    </p>
  )
}
