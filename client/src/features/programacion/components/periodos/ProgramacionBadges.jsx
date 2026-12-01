import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { Badge } from '../../../../components/ui/Badge'
import { cn } from '../../../../utils/cn'

const PERIODO_STYLES = {
  'En Curso': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  Planificado: {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  'Cierre de Actas': {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  Cerrado: {
    container: 'border-edge-strong bg-surface-subtle text-ink-secondary',
    dot: 'bg-ink-muted',
  },
}

const COHORTE_STYLES = {
  'Abierta a Admisión': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  'En Escolaridad': {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  'En Prosecución': {
    container: 'border-accent/30 bg-accent-subtle text-accent',
    dot: 'bg-accent',
  },
  Cerrada: {
    container: 'border-edge-strong bg-surface-subtle text-ink-secondary',
    dot: 'bg-ink-muted',
  },
}

const SECCION_STYLES = {
  Ofertada: {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  'En Curso': {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  Suspendida: {
    container: 'border-danger-border bg-danger-bg text-danger',
    dot: 'bg-danger',
  },
  Cerrada: {
    container: 'border-edge-strong bg-surface-subtle text-ink-muted',
    dot: 'bg-ink-muted',
  },
}

export function EstadoPeriodoBadge({ estado, className }) {
  const style = PERIODO_STYLES[estado] ?? PERIODO_STYLES.Planificado
  return (
    <Badge dotClassName={style.dot} className={cn(style.container, className)}>
      {estado}
    </Badge>
  )
}

export function EstadoCohorteBadge({ estado, className }) {
  const style = COHORTE_STYLES[estado] ?? COHORTE_STYLES['En Escolaridad']
  return (
    <Badge dotClassName={style.dot} className={cn(style.container, className)}>
      {estado}
    </Badge>
  )
}

export function EstadoSeccionBadge({ estado, className }) {
  const style = SECCION_STYLES[estado] ?? SECCION_STYLES.Ofertada
  return (
    <Badge dotClassName={style.dot} className={cn(style.container, className)}>
      {estado}
    </Badge>
  )
}

export function VigenteBadge({ className }) {
  return (
    <Badge
      icon={CheckCircle2}
      className={cn(
        'border-success-border bg-success-bg text-success',
        className,
      )}
    >
      Período vigente
    </Badge>
  )
}

export function AlertaSeccionBadge({
  severity = 'warning',
  label,
  detail,
  className,
}) {
  const isDanger = severity === 'danger'
  return (
    <Badge
      icon={isDanger ? AlertCircle : AlertTriangle}
      title={detail}
      className={cn(
        isDanger
          ? 'border-danger-border bg-danger-bg text-danger'
          : 'border-warning-border bg-warning-bg text-warning',
        className,
      )}
    >
      {label}
    </Badge>
  )
}
