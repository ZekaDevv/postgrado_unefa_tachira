import { cn } from '../../../../utils/cn'

export function DisponibilidadStatus({ isActivo, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          isActivo ? 'bg-success' : 'bg-ink-muted',
        )}
      />
      <span className={isActivo ? 'text-success' : 'text-ink-muted'}>
        {isActivo ? 'Activo' : 'Inactivo'}
      </span>
    </span>
  )
}
