import { Badge } from '../../../../components/ui/Badge'

const ESTADO_ACTIVIDAD_STYLES = {
  Programada: {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  'En Curso': {
    container: 'border-accent/30 bg-accent-subtle text-accent',
    dot: 'bg-accent',
  },
  Cumplida: {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  Vencida: {
    container: 'border-danger-border bg-danger-bg text-danger',
    dot: 'bg-danger',
  },
  Reprogramada: {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
}

const CATEGORIA_STYLES = {
  'Calendario Académico': 'border-accent/30 bg-accent-subtle text-accent',
  'Reunión de Comité / Consejo': 'border-info-border bg-info-bg text-info',
  'Hito de Investigación':
    'border-success-border bg-success-bg text-success',
  'Evaluación y Actas': 'border-warning-border bg-warning-bg text-warning',
  'Entrega / Informe':
    'border-edge-strong bg-surface-subtle text-ink-secondary',
}

const ESTADO_COMPROMISO_STYLES = {
  Pendiente: {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  'En Progreso': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  Cumplido: {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  Vencido: {
    container: 'border-danger-border bg-danger-bg text-danger',
    dot: 'bg-danger',
  },
  Reprogramado: {
    container: 'border-edge-strong bg-surface-subtle text-ink-secondary',
    dot: 'bg-ink-muted',
  },
}

export function EstadoActividadBadge({ estado, className }) {
  const style =
    ESTADO_ACTIVIDAD_STYLES[estado] ?? ESTADO_ACTIVIDAD_STYLES.Programada
  return (
    <Badge
      dotClassName={style.dot}
      className={`${style.container} ${className ?? ''}`}
    >
      {estado}
    </Badge>
  )
}

export function CategoriaActividadBadge({ categoria, className }) {
  const style =
    CATEGORIA_STYLES[categoria] ?? CATEGORIA_STYLES['Entrega / Informe']
  return <Badge className={`${style} ${className ?? ''}`}>{categoria}</Badge>
}

export function EstadoCompromisoBadge({ estado, className }) {
  const style =
    ESTADO_COMPROMISO_STYLES[estado] ?? ESTADO_COMPROMISO_STYLES.Pendiente
  return (
    <Badge
      dotClassName={style.dot}
      className={`${style.container} ${className ?? ''}`}
    >
      {estado}
    </Badge>
  )
}
