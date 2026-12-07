import { useId, useRef, useState } from 'react'
import { Award, CheckCircle2, ClipboardCheck } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { ProgressBar } from '../../../../components/ui/ProgressBar'
import { Select } from '../../../../components/ui/Select'
import {
  MODALIDADES_GRADO,
  REQUISITOS_GRADO,
} from '../../constants/participantesConstants'
import {
  getApellidosYNombres,
  getProgramaConfig,
  getRequisitosGradoResumen,
} from '../../utils/participantesSelectors'
import { ChecklistToggleItem } from '../shared/ChecklistToggleItem'
import { CondicionBadge } from '../shared/ParticipanteBadges'

export function EgresoDetalleModal({
  participante,
  onClose,
  onToggleRequisito,
  onActualizarEgreso,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  const [modalidad, setModalidad] = useState(
    () => participante?.egreso?.modalidadGrado ?? '',
  )
  const [fechaEgreso, setFechaEgreso] = useState(
    () => participante?.egreso?.fechaEgreso ?? '',
  )

  if (!participante) return null

  const programaCfg = getProgramaConfig(participante.programa)
  const reqResumen = getRequisitosGradoResumen(participante)
  const pct = Math.round((reqResumen.completed / reqResumen.total) * 100)

  const handleSaveModalidad = () => {
    onActualizarEgreso(participante.id, {
      modalidadGrado: modalidad || null,
      fechaEgreso: fechaEgreso || null,
    })
    onClose()
  }

  return (
    <Modal
      isOpen={Boolean(participante)}
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="2xl"
    >
      <Modal.Header className="items-start py-5">
        <div className="flex min-w-0 items-start gap-4">
          <PersonAvatar
            src={participante.fotoUrl}
            name={`${participante.nombres} ${participante.apellidos}`}
            variant="carnet"
            size="lg"
          />
          <div className="min-w-0 space-y-1.5">
            <h2
              id={titleId}
              className="font-serif text-xl font-semibold tracking-tight text-ink"
            >
              {getApellidosYNombres(participante)}
            </h2>
            <p className="font-mono text-xs text-ink tabular-nums">
              {participante.cedula} · {participante.expediente}
            </p>
            <p className="text-sm font-medium text-ink">
              {participante.programa} · Cohorte {participante.cohorte} ·{' '}
              <span className="tabular-nums">
                {participante.trayectoria.unidadesCreditoAprobadas}/
                {programaCfg.ucMinimas} UC · Índice{' '}
                {participante.trayectoria.indiceAcademico.toFixed(2)}
              </span>
            </p>
            <div className="pt-0.5">
              <CondicionBadge condicion={participante.condicionAcademica} />
            </div>
          </div>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar verificación de egreso"
        />
      </Modal.Header>

      <Modal.Body className="space-y-5">
        <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-4">
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="inline-flex items-center gap-2 font-medium text-ink">
              <Award size={16} strokeWidth={1.75} className="text-accent" />
              <span>Progreso para conferimiento de título</span>
            </span>
            <span className="font-semibold text-ink tabular-nums">
              {reqResumen.completed} / {reqResumen.total} ({pct}%)
            </span>
          </div>
          <ProgressBar
            value={pct}
            barClassName={reqResumen.isComplete ? 'bg-success' : 'bg-accent'}
            className="mt-2.5 h-2"
          />
          {reqResumen.isComplete && (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-success">
              <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>
                Todos los requisitos completados. Condición actualizada a
                Egresado.
              </span>
            </p>
          )}
        </div>

        <section>
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <ClipboardCheck
                size={14}
                strokeWidth={1.75}
                className="text-accent"
              />
              <span>Lista de Verificación de Egreso</span>
            </h3>
            <span className="text-xs text-ink-muted">
              Marca cada requisito verificado en el expediente
            </span>
          </div>

          <div className="space-y-2">
            {REQUISITOS_GRADO.map((req) => (
              <ChecklistToggleItem
                key={req.key}
                checked={Boolean(participante.egreso.requisitosGrado[req.key])}
                label={req.label}
                onToggle={() => onToggleRequisito(participante.id, req.key)}
                className="w-full px-3.5"
              />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3 border-t border-edge pt-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="egr-modalidad" className="mb-1">
              Modalidad de Grado
            </Label>
            <Select
              id="egr-modalidad"
              value={modalidad}
              onChange={(e) => setModalidad(e.target.value)}
            >
              <option value="">Por definir</option>
              {MODALIDADES_GRADO.map((mod) => (
                <option key={mod} value={mod}>
                  {mod}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="egr-fecha" className="mb-1">
              Fecha de Egreso / Acto
            </Label>
            <Input
              id="egr-fecha"
              type="date"
              value={fechaEgreso}
              onChange={(e) => setFechaEgreso(e.target.value)}
              className="tabular-nums"
            />
          </div>
        </section>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" size="md" onClick={onClose}>
          Cerrar
        </Button>
        <Button variant="primary" size="md" onClick={handleSaveModalidad}>
          Guardar Modalidad
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
