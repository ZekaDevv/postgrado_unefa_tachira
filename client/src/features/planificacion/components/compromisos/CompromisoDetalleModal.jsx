import { useId, useRef, useState } from 'react'
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  FileCheck2,
  Pencil,
  UserCheck,
} from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { Textarea } from '../../../../components/ui/Textarea'
import { getEffectiveCompromisoEstado } from '../../utils/planificacionSelectors'
import { EstadoCompromisoBadge } from '../shared/PlanificacionBadges'

export function CompromisoDetalleModal({
  compromiso,
  onClose,
  onEdit,
  onActualizarSeguimiento,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  const [evidencia, setEvidencia] = useState(() => compromiso?.evidencia ?? '')
  const [nuevaFecha, setNuevaFecha] = useState(
    () => compromiso?.fechaPrevista ?? '',
  )
  const [errorMsg, setErrorMsg] = useState('')

  if (!compromiso) return null

  const estadoEfectivo = getEffectiveCompromisoEstado(compromiso)
  const isCumplido = estadoEfectivo === 'Cumplido'

  const handleAction = (nuevoEstado) => {
    if (nuevoEstado === 'Cumplido' && !evidencia.trim()) {
      setErrorMsg(
        'Indica la referencia o evidencia documental para cerrar el compromiso.',
      )
      return
    }
    onActualizarSeguimiento(compromiso.id, {
      estado: nuevoEstado,
      evidencia: evidencia.trim(),
      fechaPrevista:
        nuevoEstado === 'Reprogramado' ? nuevaFecha : compromiso.fechaPrevista,
    })
    onClose()
  }

  return (
    <Modal
      isOpen={Boolean(compromiso)}
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="2xl"
    >
      <Modal.Header>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span className="font-mono font-medium text-ink tabular-nums">
              {compromiso.id}
            </span>
            <span aria-hidden="true">·</span>
            <EstadoCompromisoBadge estado={estadoEfectivo} />
          </div>

          <h2
            id={titleId}
            className="mt-1.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {compromiso.titulo}
          </h2>

          <p className="mt-0.5 text-xs text-ink-secondary">
            {compromiso.origen} · {compromiso.programa}
          </p>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar seguimiento de compromiso"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div className="flex items-center gap-4 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-4">
          <PersonAvatar
            src={compromiso.responsableFotoUrl}
            name={compromiso.responsable}
            variant="carnet"
            size="md"
          />
          <div className="min-w-0 flex-1 space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink uppercase">
              <UserCheck size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Persona Responsable</span>
            </p>
            <p className="text-base font-semibold text-ink">
              {compromiso.responsable}
            </p>
            {compromiso.responsableCargo && (
              <p className="text-xs text-ink">{compromiso.responsableCargo}</p>
            )}
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-3 rounded-[var(--radius-lg)] border border-edge p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
              <CalendarClock size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Fecha prevista</span>
            </dt>
            <dd className="mt-1 font-mono text-xs font-medium text-ink tabular-nums">
              {compromiso.fechaPrevista}
            </dd>
          </div>
          <div>
            <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
              <FileCheck2 size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Cumplimiento</span>
            </dt>
            <dd className="mt-1 font-mono text-xs font-medium text-ink tabular-nums">
              {compromiso.fechaCumplimiento ?? 'Pendiente'}
            </dd>
          </div>
        </dl>

        <section className="rounded-[var(--radius-lg)] border border-edge p-4">
          <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Detalle del Acuerdo
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink">
            {compromiso.descripcion || 'Sin detalle registrado.'}
          </p>
        </section>

        {!isCumplido ? (
          <section className="space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/40 p-4">
            <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Seguimiento y Registro de Evidencia
            </h3>

            <div>
              <Label htmlFor="comp-seg-evidencia" className="mb-1">
                Evidencia documental / referencia de cierre
              </Label>
              <Textarea
                id="comp-seg-evidencia"
                rows={2}
                value={evidencia}
                error={Boolean(errorMsg)}
                onChange={(e) => {
                  setEvidencia(e.target.value)
                  if (errorMsg) setErrorMsg('')
                }}
                placeholder="Ej. Oficio, número de acta, minuta firmada o informe remitido..."
              />
              <FieldError message={errorMsg} />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[200px]">
                <Label htmlFor="comp-seg-fecha" className="mb-1 text-xs">
                  Nueva fecha (si se reprograma)
                </Label>
                <Input
                  id="comp-seg-fecha"
                  type="date"
                  value={nuevaFecha}
                  onChange={(e) => setNuevaFecha(e.target.value)}
                  className="tabular-nums"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {estadoEfectivo !== 'En Progreso' && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleAction('En Progreso')}
                  >
                    <Clock size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>En Progreso</span>
                  </Button>
                )}
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleAction('Reprogramado')}
                >
                  Reprogramar
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleAction('Cumplido')}
                >
                  <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Cerrar Cumplido</span>
                </Button>
              </div>
            </div>
          </section>
        ) : (
          <section className="rounded-[var(--radius-lg)] border border-success-border bg-success-bg/60 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-success uppercase">
              <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Evidencia de Cumplimiento</span>
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink">
              {compromiso.evidencia || 'Cerrado sin soporte detallado.'}
            </p>
          </section>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" size="md" onClick={onClose}>
          Cerrar
        </Button>
        <Button variant="primary" size="md" onClick={() => onEdit(compromiso)}>
          <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Editar Compromiso</span>
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
