import { useId, useRef } from 'react'
import {
  CalendarCheck2,
  ClipboardList,
  GraduationCap,
  Mail,
  Pencil,
  Phone,
} from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { ProgressBar } from '../../../../components/ui/ProgressBar'
import {
  getApellidosYNombres,
  getRecaudosAdmisionResumen,
  getRecaudosRequeridosPorOrigen,
} from '../../utils/participantesSelectors'
import { ChecklistToggleItem } from '../shared/ChecklistToggleItem'
import {
  EstadoAdmisionBadge,
  IdiomaBadge,
  OrigenTituloBadge,
} from '../shared/ParticipanteBadges'
import { AdmisionDecisionSection } from './AdmisionDecisionSection'

export function AdmisionDetalleModal({
  participante,
  onClose,
  onEdit,
  onToggleRecaudo,
  onCambiarEstado,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const isOpen = Boolean(participante)

  if (!participante) return null

  const { admision, trayectoria } = participante
  const recaudosRequeridos = getRecaudosRequeridosPorOrigen(
    participante.origenTitulo,
    participante.esExtranjeroResidente,
  )
  const recaudosResumen = getRecaudosAdmisionResumen(participante)
  const recaudosPct =
    recaudosResumen.total > 0
      ? Math.round((recaudosResumen.completed / recaudosResumen.total) * 100)
      : 0

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="3xl"
    >
      <Modal.Header className="py-4.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span className="font-mono font-medium tracking-wide text-ink tabular-nums">
              {participante.expediente}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-ink-secondary tabular-nums">
              {participante.cedula}
            </span>
            <span aria-hidden="true">·</span>
            <EstadoAdmisionBadge estado={admision.estado} />
            <OrigenTituloBadge origen={participante.origenTitulo} />
          </div>

          <h2
            id={titleId}
            className="mt-1.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {getApellidosYNombres(participante)}
          </h2>

          <p className="mt-0.5 text-sm text-ink-secondary">
            {participante.programa}{' '}
            <span className="text-ink-muted">
              · Cohorte {participante.cohorte} · Período{' '}
              {participante.periodoIngreso}
            </span>
          </p>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar ficha de admisión"
        />
      </Modal.Header>

      <Modal.Body className="space-y-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">Recaudos</p>
            <p className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
              {recaudosResumen.completed}{' '}
              <span className="text-sm font-medium text-ink-muted">
                / {recaudosResumen.total}
              </span>
            </p>
            <ProgressBar
              value={recaudosPct}
              barClassName={
                recaudosResumen.isComplete ? 'bg-success' : 'bg-warning'
              }
              className="mt-2"
            />
            <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
              {recaudosResumen.isComplete
                ? 'Expediente completo'
                : `Faltan ${recaudosResumen.total - recaudosResumen.completed}`}
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">
              Evaluación Baremo
            </p>
            <p className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
              {admision.puntajeBaremo !== null
                ? `${admision.puntajeBaremo} pts`
                : 'Pendiente'}
            </p>
            <p className="mt-1.5 text-[11px] text-ink-muted">
              Credenciales académicas
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">Entrevista</p>
            <p className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums">
              {admision.fechaEntrevista ?? 'Por programar'}
            </p>
            <p className="mt-1.5 text-[11px] text-ink-muted">
              Comité Académico
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">
              Idioma Instrumental
            </p>
            <div className="mt-1.5">
              <IdiomaBadge
                estado={trayectoria.idiomaInstrumental.estado}
                nota={trayectoria.idiomaInstrumental.nota}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-ink-muted">
              {trayectoria.idiomaInstrumental.idioma}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-[var(--radius-lg)] border border-edge p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <GraduationCap
                size={14}
                strokeWidth={1.75}
                className="text-accent"
              />
              <span>Perfil de Ingreso y Contacto</span>
            </h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Título de pregrado</dt>
                <dd className="text-right font-medium text-ink">
                  {participante.tituloPregrado || '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Universidad</dt>
                <dd className="text-right font-medium text-ink">
                  {participante.universidadOrigen || '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Preinscripción</dt>
                <dd className="font-mono text-xs text-ink tabular-nums">
                  {participante.fechaPreinscripcion ?? '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Fecha de ingreso</dt>
                <dd className="font-mono text-xs text-ink tabular-nums">
                  {participante.fechaIngreso ?? 'Pendiente'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-edge/70 pt-2">
                <dt className="inline-flex items-center gap-1.5 text-ink-muted">
                  <Phone size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Teléfono</span>
                </dt>
                <dd className="font-mono text-xs text-ink tabular-nums">
                  {participante.telefono || '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-ink-muted">
                  <Mail size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Correo</span>
                </dt>
                <dd className="truncate text-xs text-ink">
                  {participante.correo || '—'}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-[var(--radius-lg)] border border-edge p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <CalendarCheck2
                size={14}
                strokeWidth={1.75}
                className="text-accent"
              />
              <span>Propuesta de Investigación</span>
            </h3>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div>
                <dt className="text-xs text-ink-muted">
                  Línea de investigación
                </dt>
                <dd className="mt-0.5 text-xs font-medium text-ink">
                  {admision.propuestaInvestigacion.lineaInvestigacion || '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Título tentativo</dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-ink">
                  {admision.propuestaInvestigacion.tituloTentativo ||
                    'Sin propuesta registrada aún.'}
                </dd>
              </div>
              {admision.observaciones && (
                <div className="border-t border-edge/70 pt-2.5">
                  <dt className="text-xs text-ink-muted">Observaciones</dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                    {admision.observaciones}
                  </dd>
                </div>
              )}
            </dl>
          </section>
        </div>

        <section>
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <ClipboardList
                size={14}
                strokeWidth={1.75}
                className="text-accent"
              />
              <span>
                Verificación de Recaudos ({recaudosResumen.completed}/
                {recaudosResumen.total})
              </span>
            </h3>
            <span className="text-xs text-ink-muted">
              Haz clic en un recaudo para actualizar su recepción
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {recaudosRequeridos.map((item) => (
              <ChecklistToggleItem
                key={item.key}
                checked={Boolean(admision.recaudos[item.key])}
                label={item.label}
                onToggle={() => onToggleRecaudo(participante.id, item.key)}
              />
            ))}
          </div>
        </section>

        <AdmisionDecisionSection
          participante={participante}
          onCambiarEstado={onCambiarEstado}
        />
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" size="md" onClick={onClose}>
          Cerrar
        </Button>
        <Button
          variant="primary"
          size="md"
          onClick={() => onEdit(participante)}
        >
          <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Editar Datos</span>
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
