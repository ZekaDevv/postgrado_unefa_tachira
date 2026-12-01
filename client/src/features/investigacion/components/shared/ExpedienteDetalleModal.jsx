import {
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  UserCheck,
} from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { cn } from '../../../../utils/cn'
import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../../utils/personFormatters'
import { getReglasNivel } from '../../utils/investigacionSelectors'
import { ExpedienteHistorialSection } from './ExpedienteHistorialSection'
import { InvestigacionEstadoBadge } from './InvestigacionEstadoBadge'

function CheckItem({ ok, label }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      {ok ? (
        <CheckCircle2
          size={14}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-success"
        />
      ) : (
        <Clock
          size={14}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-ink-muted"
        />
      )}
      <span className={cn(ok ? 'font-medium text-ink' : 'text-ink-muted')}>
        {label}
      </span>
    </div>
  )
}

export function ExpedienteDetalleModal({ expediente, onClose, onEdit }) {
  const isOpen = Boolean(expediente)
  if (!isOpen) return null

  const reglas = getReglasNivel(expediente.nivel)
  const participanteNombre = getApellidosYNombres(expediente.participante)
  const tutorNombre = expediente.tutor
    ? getNombreCompleto(expediente.tutor)
    : 'Sin tutor asignado'

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      ariaLabelledBy="expediente-detalle-title"
    >
      <Modal.Header>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[var(--radius-xs)] border border-edge bg-surface-subtle px-2 py-0.5 font-mono text-xs font-semibold text-ink tabular-nums">
              {expediente.codigo}
            </span>
            <InvestigacionEstadoBadge estado={expediente.estado} />
          </div>
          <h2
            id="expediente-detalle-title"
            className="mt-2 font-serif text-xl font-semibold text-ink"
          >
            {expediente.titulo}
          </h2>
          <p className="mt-1 text-xs text-ink-secondary">
            {expediente.tipoProducto} · {expediente.programa}
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <Modal.Body className="space-y-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <section className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <UserCheck size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Participante</span>
            </p>
            <p className="mt-1.5 text-sm font-semibold text-ink">
              {participanteNombre}
            </p>
            <p className="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
              {expediente.participante?.cedula} ·{' '}
              {expediente.participante?.expediente || 'Sin exp.'} · Cohorte{' '}
              {expediente.participante?.cohorte || '—'}
            </p>
          </section>

          <section className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Clasificación Metodológica</span>
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">
              {expediente.lineaInvestigacion}
            </p>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Modalidad:{' '}
              {expediente.modalidadMetodologica || 'Investigación de Campo'}
            </p>
          </section>
        </div>

        <section className="rounded-[var(--radius-lg)] border border-edge bg-surface p-4">
          <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            <FileCheck2 size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Prerrequisitos, Consignación y Tutoría</span>
          </h3>

          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <CheckItem
                ok={Boolean(expediente.proyecto?.prerrequisitosVerificados)}
                label="Prerrequisitos académicos e idioma verificados"
              />
              <CheckItem
                ok={Boolean(expediente.proyecto?.autorizacionEscritaTutor)}
                label="Autorización escrita del tutor consignada"
              />
              <div className="pt-1 text-xs text-ink-secondary tabular-nums">
                Extensión:{' '}
                <strong className="text-ink">
                  {expediente.proyecto?.paginas ?? 0} /{' '}
                  {reglas.maxPaginasProyecto} págs.
                </strong>{' '}
                · Anillados:{' '}
                <strong className="text-ink">
                  {expediente.proyecto?.ejemplaresConsignados ?? 0} /{' '}
                  {reglas.ejemplaresProyecto}
                </strong>
              </div>
            </div>

            <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 p-3">
              <p className="text-xs font-medium text-ink-muted">Tutor Actual</p>
              <p className="mt-0.5 text-sm font-semibold text-ink">
                {tutorNombre}
              </p>
              {expediente.tutor && (
                <p className="mt-0.5 text-xs text-ink-secondary">
                  {expediente.tutor.gradoAcademico} ·{' '}
                  {expediente.tutor.procedencia}
                  {expediente.tutor.institucionOrigen
                    ? ` (${expediente.tutor.institucionOrigen})`
                    : ''}
                </p>
              )}
            </div>
          </div>
        </section>

        <ExpedienteHistorialSection expediente={expediente} />

        {expediente.observaciones && (
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3.5 py-2.5 text-xs text-ink-secondary">
            <span className="font-semibold text-ink">Observaciones: </span>
            {expediente.observaciones}
          </div>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
        {onEdit && (
          <Button variant="primary" onClick={() => onEdit(expediente)}>
            Editar Proyecto
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  )
}
