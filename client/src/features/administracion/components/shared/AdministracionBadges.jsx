import { Badge } from '../../../../components/ui/Badge'
import { ROL_LABELS } from '../../constants/administracionConstants'

const NIVEL_STYLES = {
  Doctorado: 'border-brand/25 bg-brand/10 text-brand',
  Maestría: 'border-accent/25 bg-accent-subtle text-accent',
  Especialización: 'border-info/25 bg-info-bg text-info',
  'Especialización Técnica': 'border-info/25 bg-info-bg text-info',
  Diplomado: 'border-edge-strong bg-surface-subtle text-ink-secondary',
}

const PERIODO_STYLES = {
  Activo: {
    className: 'border-success/25 bg-success-bg text-success',
    dotClassName: 'bg-success',
  },
  Planificado: {
    className: 'border-info/25 bg-info-bg text-info',
    dotClassName: 'bg-info',
  },
  Cerrado: {
    className: 'border-edge-strong bg-surface-subtle text-ink-secondary',
    dotClassName: 'bg-ink-muted',
  },
}

const ROL_STYLES = {
  ADMINISTRADOR: 'border-brand/25 bg-brand/10 text-brand',
  DECANO: 'border-accent/25 bg-accent-subtle text-accent',
  JEFE_POSTGRADO: 'border-info/25 bg-info-bg text-info',
  JEFE_ACADEMICO: 'border-info/25 bg-info-bg text-info',
  JEFE_GESTION_EDUCATIVA: 'border-success/25 bg-success-bg text-success',
  COORDINADOR_PROGRAMA: 'border-edge-strong bg-surface-subtle text-ink-secondary',
}

const ACCION_STYLES = {
  Creación: 'border-success/25 bg-success-bg text-success',
  Actualización: 'border-info/25 bg-info-bg text-info',
  'Cambio de Estado': 'border-warning/30 bg-warning-bg text-warning',
  Permisos: 'border-accent/25 bg-accent-subtle text-accent',
  Respaldo: 'border-brand/25 bg-brand/10 text-brand',
  Restauración: 'border-warning/30 bg-warning-bg text-warning',
}

const RESULTADO_STYLES = {
  Exitoso: {
    className: 'border-success/25 bg-success-bg text-success',
    dotClassName: 'bg-success',
  },
  Advertencia: {
    className: 'border-warning/30 bg-warning-bg text-warning',
    dotClassName: 'bg-warning',
  },
  Denegado: {
    className: 'border-danger/25 bg-danger-bg text-danger',
    dotClassName: 'bg-danger',
  },
}

export function EstadoActivoBadge({
  activo,
  activoLabel = 'Activo',
  inactivoLabel = 'Inactivo',
}) {
  return (
    <Badge
      dotClassName={activo ? 'bg-success' : 'bg-ink-muted'}
      className={
        activo
          ? 'border-success/25 bg-success-bg text-success'
          : 'border-edge-strong bg-surface-subtle text-ink-secondary'
      }
    >
      {activo ? activoLabel : inactivoLabel}
    </Badge>
  )
}

export function NivelProgramaBadge({ nivel }) {
  return (
    <Badge
      className={
        NIVEL_STYLES[nivel] ??
        'border-edge-strong bg-surface-subtle text-ink-secondary'
      }
    >
      {nivel}
    </Badge>
  )
}

export function EstadoPeriodoBadge({ estado }) {
  const style = PERIODO_STYLES[estado] ?? PERIODO_STYLES.Cerrado
  return (
    <Badge dotClassName={style.dotClassName} className={style.className}>
      {estado}
    </Badge>
  )
}

export function RolUsuarioBadge({ rol }) {
  return (
    <Badge
      className={
        ROL_STYLES[rol] ??
        'border-edge-strong bg-surface-subtle text-ink-secondary'
      }
    >
      {ROL_LABELS[rol] ?? rol}
    </Badge>
  )
}

export function AccionAuditoriaBadge({ accion }) {
  return (
    <Badge
      className={
        ACCION_STYLES[accion] ??
        'border-edge-strong bg-surface-subtle text-ink-secondary'
      }
    >
      {accion}
    </Badge>
  )
}

export function ResultadoAuditoriaBadge({ resultado }) {
  const style = RESULTADO_STYLES[resultado] ?? RESULTADO_STYLES.Exitoso
  return (
    <Badge dotClassName={style.dotClassName} className={style.className}>
      {resultado}
    </Badge>
  )
}
