import { Badge } from '../../../../components/ui/Badge'
import { cn } from '../../../../utils/cn'

const ESTADO_STYLES = {
  'Propuesta en Comité': {
    container: 'border-edge-strong bg-surface-subtle text-ink-secondary',
    dot: 'bg-ink-muted',
  },
  'Tema Aprobado': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  'Proyecto en Desarrollo': {
    container: 'border-accent/30 bg-accent-subtle text-accent',
    dot: 'bg-accent',
  },
  'Proyecto Consignado': {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  'Jurado por Designar': {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  'Proyecto en Revisión': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  'Correcciones de Proyecto': {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  'Rústico en Revisión': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  'Entrevista Privada': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  'Apto para Defensa': {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  'Defensa Programada': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  'Suspendida / Reprogramada': {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  'Aprobado (Pend. Tomo)': {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  'Cerrado / Consignado': {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  'No Aprobado': {
    container: 'border-danger-border bg-danger-bg text-danger',
    dot: 'bg-danger',
  },
}

const DEFAULT_STYLE = {
  container: 'border-edge-strong bg-surface-subtle text-ink-secondary',
  dot: 'bg-ink-muted',
}

export function InvestigacionEstadoBadge({ estado, className }) {
  const style = ESTADO_STYLES[estado] ?? DEFAULT_STYLE

  return (
    <Badge
      dotClassName={style.dot}
      className={cn(style.container, className)}
    >
      {estado}
    </Badge>
  )
}
