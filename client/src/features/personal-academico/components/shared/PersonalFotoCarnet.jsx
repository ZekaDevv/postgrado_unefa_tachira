import { useState } from 'react'
import { cn } from '../../../../utils/cn'

function getInitials(person) {
  if (!person) return '—'
  const first = String(person.nombres ?? '').trim().charAt(0)
  const last = String(person.apellidos ?? '').trim().charAt(0)
  const initials = `${first}${last}`.toUpperCase()
  return initials || 'PA'
}

export function PersonalFotoCarnet({ person, size = 'lg', className }) {
  const [hasError, setHasError] = useState(false)
  const imageSrc = !hasError ? (person?.fotoUrl || person?.foto || '') : ''
  const isCompact = size === 'sm'
  const initials = getInitials(person)

  return (
    <div
      className={cn(
        'shrink-0 overflow-hidden rounded-[var(--radius-sm)] border border-edge bg-surface-subtle/50 flex flex-col items-center justify-center select-none',
        isCompact ? 'h-14 w-11' : 'h-24 w-20',
        className,
      )}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={`Fotografía de ${person?.nombres ?? ''} ${person?.apellidos ?? ''}`.trim()}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex flex-col items-center justify-center px-1 text-center">
          <span
            className={cn(
              'font-semibold tracking-tight text-ink',
              isCompact ? 'text-xs' : 'text-base',
            )}
          >
            {initials}
          </span>
          <span
            className={cn(
              'text-ink-muted leading-tight',
              isCompact ? 'text-[9px]' : 'text-[10px]',
            )}
          >
            Sin foto
          </span>
        </div>
      )}
    </div>
  )
}
