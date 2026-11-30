import {
  CalendarCheck2,
  CheckCircle2,
  UserCheck,
  XCircle,
} from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { isEnProcesoAdmision } from '../../hooks/useAdmisionView'

export function AdmisionDecisionSection({ participante, onCambiarEstado }) {
  const { admision } = participante
  const esEnProceso = isEnProcesoAdmision(admision.estado)

  if (esEnProceso) {
    return (
      <section className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Decisión del Proceso de Admisión
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Al aprobar el ingreso, el aspirante pasa automáticamente a
              participante activo en Trayectoria Académica.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {admision.estado !== 'Entrevista Programada' && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  onCambiarEstado(participante.id, 'Entrevista Programada')
                }
              >
                <CalendarCheck2
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Pasar a Entrevista</span>
              </Button>
            )}

            <Button
              variant="secondary"
              size="sm"
              onClick={() => onCambiarEstado(participante.id, 'No Admitido')}
              className="text-danger hover:bg-danger-bg"
            >
              <XCircle size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>No Admitir</span>
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={() => onCambiarEstado(participante.id, 'Admitido')}
            >
              <UserCheck size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Aprobar Ingreso</span>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  if (admision.estado === 'Admitido') {
    return (
      <div className="flex items-center gap-2 rounded-[var(--radius-md)] border border-success-border bg-success-bg px-3.5 py-2.5 text-xs font-medium text-success">
        <CheckCircle2
          size={15}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0"
        />
        <span>
          Ingreso formalizado el {participante.fechaIngreso ?? '—'}. Este
          participante ya forma parte del registro de Trayectoria Académica.
        </span>
      </div>
    )
  }

  return null
}
