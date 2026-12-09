import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
} from 'lucide-react'
import { Badge } from '../../../../components/ui/Badge'
import { cn } from '../../../../utils/cn'

const CONDICION_STYLES = {
  Activo: {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  'Solo Trabajo/Tesis': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  'En Riesgo': {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  Suspendido: {
    container: 'border-danger-border bg-danger-bg text-danger',
    dot: 'bg-danger',
  },
  Retirado: {
    container: 'border-edge-strong bg-surface-subtle text-ink-secondary',
    dot: 'bg-ink-muted',
  },
  Egresado: {
    container: 'border-accent/30 bg-accent-subtle text-accent',
    dot: 'bg-accent',
  },
  Aspirante: {
    container: 'border-edge-strong bg-surface-subtle text-ink-secondary',
    dot: 'bg-ink-muted',
  },
}

const PERMANENCIA_STYLES = {
  Vigente: 'border-success-border bg-success-bg text-success',
  Culminado: 'border-accent/30 bg-accent-subtle text-accent',
  'Por vencer': 'border-warning-border bg-warning-bg text-warning',
  Vencida: 'border-danger-border bg-danger-bg text-danger',
  'No aplica': 'border-edge bg-surface-subtle text-ink-muted',
}

const ASIGNATURA_STYLES = {
  Aprobada: 'border-success-border bg-success-bg text-success',
  Reconocida: 'border-info-border bg-info-bg text-info',
  Acreditada: 'border-info-border bg-info-bg text-info',
  Cursando: 'border-accent/30 bg-accent-subtle text-accent',
  Reprobada: 'border-danger-border bg-danger-bg text-danger',
  Retirada: 'border-edge-strong bg-surface-subtle text-ink-secondary',
}

const ADMISION_STYLES = {
  Preinscrito: {
    container: 'border-edge-strong bg-surface-subtle text-ink-secondary',
    dot: 'bg-ink-muted',
  },
  'En Revisión': {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  'Entrevista Programada': {
    container: 'border-info-border bg-info-bg text-info',
    dot: 'bg-info',
  },
  Admitido: {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  'No Admitido': {
    container: 'border-danger-border bg-danger-bg text-danger',
    dot: 'bg-danger',
  },
  Anulado: {
    container: 'border-danger-border bg-danger-bg text-danger',
    dot: 'bg-danger',
  },
}

const ORIGEN_TITULO_STYLES = {
  UNEFA: 'border-accent/30 bg-accent-subtle text-accent',
  Nacional: 'border-edge-strong bg-surface-subtle text-ink-secondary',
  Extranjero: 'border-info-border bg-info-bg text-info',
}

const SOLICITUD_STYLES = {
  Pendiente: {
    container: 'border-warning-border bg-warning-bg text-warning',
    dot: 'bg-warning',
  },
  Aprobado: {
    container: 'border-success-border bg-success-bg text-success',
    dot: 'bg-success',
  },
  Rechazado: {
    container: 'border-danger-border bg-danger-bg text-danger',
    dot: 'bg-danger',
  },
}

const MOVIMIENTO_STYLES = {
  Retiro: 'border-danger-border bg-danger-bg text-danger',
  'Suspensión Académica': 'border-danger-border bg-danger-bg text-danger',
  Reingreso: 'border-success-border bg-success-bg text-success',
  'Cambio de Programa': 'border-info-border bg-info-bg text-info',
  'Reconocimiento de UC': 'border-accent/30 bg-accent-subtle text-accent',
  'Acreditación por Baremo': 'border-accent/30 bg-accent-subtle text-accent',
  'Modificación de Inscripción':
    'border-edge-strong bg-surface-subtle text-ink-secondary',
}

export function CondicionBadge({ condicion, className }) {
  const style = CONDICION_STYLES[condicion] ?? CONDICION_STYLES.Aspirante
  return (
    <Badge
      dotClassName={style.dot}
      className={cn(style.container, className)}
    >
      {condicion}
    </Badge>
  )
}

export function PermanenciaBadge({ estado, fechaLimite, className }) {
  const style = PERMANENCIA_STYLES[estado] ?? PERMANENCIA_STYLES['No aplica']
  const Icon =
    estado === 'Vencida'
      ? AlertCircle
      : estado === 'Por vencer'
        ? AlertTriangle
        : estado === 'Vigente' || estado === 'Culminado'
          ? CheckCircle2
          : Clock

  return (
    <Badge
      icon={Icon}
      title={
        fechaLimite ? `Fecha límite de permanencia: ${fechaLimite}` : undefined
      }
      className={cn('gap-1 tabular-nums', style, className)}
    >
      {estado}
    </Badge>
  )
}

export function IdiomaBadge({ estado, nota, className }) {
  const aprobado = estado?.startsWith('Aprobado')
  const cursando = estado === 'Cursando Curso'
  const esSuficiencia = estado === 'Aprobado (Suficiencia)'

  const style = aprobado
    ? 'border-success-border bg-success-bg text-success'
    : cursando
      ? 'border-info-border bg-info-bg text-info'
      : 'border-warning-border bg-warning-bg text-warning'

  const label = esSuficiencia
    ? nota !== null && nota !== undefined
      ? `Suficiencia (${nota} pts)`
      : 'Suficiencia'
    : estado === 'Aprobado (Certificado 80h)'
      ? 'Certificado (≥ 80 h)'
      : cursando
        ? 'Cursando idioma'
        : 'Pendiente'

  const title = esSuficiencia
    ? 'Aprobado mediante prueba de suficiencia universitaria'
    : estado === 'Aprobado (Certificado 80h)'
      ? 'Aprobado mediante certificado universitario de al menos 80 horas'
      : estado

  return (
    <Badge
      icon={aprobado ? CheckCircle2 : Clock}
      title={title}
      className={cn('gap-1 tabular-nums', style, className)}
    >
      {label}
    </Badge>
  )
}

export function AsignaturaEstadoBadge({ estado, className }) {
  const style = ASIGNATURA_STYLES[estado] ?? ASIGNATURA_STYLES.Retirada
  return <Badge className={cn(style, className)}>{estado}</Badge>
}

export function EstadoAdmisionBadge({ estado, className }) {
  const style = ADMISION_STYLES[estado] ?? ADMISION_STYLES.Preinscrito
  return (
    <Badge dotClassName={style.dot} className={cn(style.container, className)}>
      {estado}
    </Badge>
  )
}

export function OrigenTituloBadge({ origen, className }) {
  const style = ORIGEN_TITULO_STYLES[origen] ?? ORIGEN_TITULO_STYLES.Nacional
  const label =
    origen === 'UNEFA'
      ? 'Egresado UNEFA'
      : origen === 'Extranjero'
        ? 'Universidad Extranjera'
        : 'Universidad Nacional'

  return <Badge className={cn(style, className)}>{label}</Badge>
}

export function EstadoSolicitudBadge({ estado, className }) {
  const style = SOLICITUD_STYLES[estado] ?? SOLICITUD_STYLES.Pendiente
  return (
    <Badge dotClassName={style.dot} className={cn(style.container, className)}>
      {estado}
    </Badge>
  )
}

export function TipoMovimientoBadge({ tipo, className }) {
  const style =
    MOVIMIENTO_STYLES[tipo] ??
    'border-edge-strong bg-surface-subtle text-ink-secondary'
  return <Badge className={cn(style, className)}>{tipo}</Badge>
}

export function AlertaPill({ nivel, mensaje, className }) {
  const styles = {
    danger: 'border-danger-border bg-danger-bg text-danger',
    warning: 'border-warning-border bg-warning-bg text-warning',
    info: 'border-info-border bg-info-bg text-info',
  }

  const Icon =
    nivel === 'danger'
      ? AlertCircle
      : nivel === 'warning'
        ? AlertTriangle
        : Info

  return (
    <div
      className={cn(
        'flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-xs font-medium',
        styles[nivel] ?? styles.info,
        className,
      )}
    >
      <Icon
        size={15}
        strokeWidth={1.75}
        aria-hidden="true"
        className="mt-0.5 shrink-0"
      />
      <span>{mensaje}</span>
    </div>
  )
}
