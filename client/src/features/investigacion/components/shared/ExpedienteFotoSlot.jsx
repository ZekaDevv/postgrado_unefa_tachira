import { cn } from '../../../../utils/cn'

const SIZE_CLASSES = {
  lg: 'h-28 w-24 text-lg',
  md: 'h-14 w-11 text-xs',
  sm: 'h-12 w-10 text-xs',
}

function getInitials(nombres = '', apellidos = '') {
  const first = String(nombres).trim().charAt(0)
  const last = String(apellidos).trim().charAt(0)
  const combined = `${first}${last}`.toUpperCase()
  return combined || '—'
}

export function ExpedienteFotoSlot({
  foto,
  nombres,
  apellidos,
  size = 'md',
  showEmptyLabel = false,
}) {
  const initials = getInitials(nombres, apellidos)
  const altText = `${nombres ?? ''} ${apellidos ?? ''}`.trim() || 'Fotografía'

  return (
    <div
      className={cn(
        'flex shrink-0 flex-col items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border border-edge bg-surface-subtle text-center',
        SIZE_CLASSES[size] ?? SIZE_CLASSES.md,
      )}
    >
      {foto ? (
        <img
          src={foto}
          alt={altText}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex flex-col items-center justify-center px-1">
          <span className="font-semibold tracking-wide text-ink-secondary">
            {initials}
          </span>
          {showEmptyLabel && (
            <span className="mt-1 text-[10px] leading-tight text-ink-muted">
              Sin fotografía
            </span>
          )}
        </div>
      )}
    </div>
  )
}
