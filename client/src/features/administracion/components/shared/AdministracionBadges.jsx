import { cn } from '../../../../utils/cn'
import { ROL_LABELS } from '../../constants/administracionConstants'

export function EstadoActivoBadge({
  activo,
  activoLabel = 'Activo',
  inactivoLabel = 'Inactivo',
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap',
        activo ? 'text-ink' : 'text-ink-muted',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'h-1.5 w-1.5 shrink-0 rounded-full',
          activo ? 'bg-brand' : 'bg-edge-strong',
        )}
      />
      <span>{activo ? activoLabel : inactivoLabel}</span>
    </span>
  )
}

export function NivelProgramaBadge({ nivel }) {
  return <span className="text-sm text-ink whitespace-nowrap">{nivel}</span>
}

export function EstadoPeriodoBadge({ estado }) {
  const isActivo = estado === 'Activo'
  const isCerrado = estado === 'Cerrado'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap',
        isCerrado ? 'text-ink-muted' : 'text-ink',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'h-1.5 w-1.5 shrink-0 rounded-full',
          isActivo ? 'bg-brand' : 'bg-edge-strong',
        )}
      />
      <span>{estado}</span>
    </span>
  )
}

export function RolUsuarioBadge({ rol }) {
  return (
    <span className="text-sm text-ink">{ROL_LABELS[rol] ?? rol}</span>
  )
}

export function AccionAuditoriaBadge({ accion }) {
  return <span className="text-sm text-ink whitespace-nowrap">{accion}</span>
}

export function ResultadoAuditoriaBadge({ resultado }) {
  const toneClass =
    resultado === 'Denegado'
      ? 'text-danger'
      : resultado === 'Advertencia'
        ? 'text-warning'
        : 'text-ink'

  const dotClass =
    resultado === 'Denegado'
      ? 'bg-danger'
      : resultado === 'Advertencia'
        ? 'bg-warning'
        : 'bg-brand'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap',
        toneClass,
      )}
    >
      <span
        aria-hidden="true"
        className={cn('h-1.5 w-1.5 shrink-0 rounded-full', dotClass)}
      />
      <span>{resultado}</span>
    </span>
  )
}
