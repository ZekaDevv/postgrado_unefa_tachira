import { useMemo, useState } from 'react'
import { Info } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../../utils/personFormatters'
import { usePersonalAcademico } from '../../../personal-academico/hooks/usePersonalAcademico'
import {
  getProgramaInvestigacionConfig,
  validarGradoTutor,
} from '../../utils/investigacionSelectors'

export function CambioTutorModal({ expediente, onClose, onConfirm }) {
  const { personal } = usePersonalAcademico()
  const [nuevoTutorId, setNuevoTutorId] = useState('')
  const [fechaSolicitud, setFechaSolicitud] = useState(() =>
    new Date().toISOString().slice(0, 10),
  )
  const [motivo, setMotivo] = useState('')
  const [avalComite, setAvalComite] = useState('')
  const [aprobacionConsejo, setAprobacionConsejo] = useState('')
  const [errors, setErrors] = useState({})

  const programaCfg = getProgramaInvestigacionConfig(expediente?.programa)
  const tutorActualId = expediente?.tutor?.personalId ?? ''

  const candidatos = useMemo(
    () =>
      personal.filter(
        (doc) =>
          doc.roles.includes('Tutor') &&
          doc.disponible &&
          doc.id !== tutorActualId &&
          validarGradoTutor(doc.gradoAcademico, expediente?.programa).valido,
      ),
    [personal, tutorActualId, expediente?.programa],
  )

  const tutorSeleccionado = candidatos.find((c) => c.id === nuevoTutorId) ?? null

  if (!expediente) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!tutorSeleccionado) {
      nextErrors.nuevoTutorId =
        'Selecciona el nuevo tutor compatible con el nivel del programa.'
    }
    if (!motivo.trim()) {
      nextErrors.motivo = 'Indica el motivo de la sustitución o renuncia.'
    }
    if (!avalComite.trim()) {
      nextErrors.avalComite = 'Registra el aval o acta del Comité Académico.'
    }
    if (!aprobacionConsejo.trim()) {
      nextErrors.aprobacionConsejo =
        'Registra el número de resolución del Consejo de Núcleo.'
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onConfirm(expediente.id, {
      nuevoTutor: {
        personalId: tutorSeleccionado.id,
        cedula: tutorSeleccionado.cedula,
        nombres: tutorSeleccionado.nombres,
        apellidos: tutorSeleccionado.apellidos,
        gradoAcademico: tutorSeleccionado.gradoAcademico,
        procedencia: tutorSeleccionado.procedencia,
        institucionOrigen: tutorSeleccionado.institucionOrigen,
      },
      motivo: motivo.trim(),
      fechaSolicitud,
      fechaCambio: new Date().toISOString().slice(0, 10),
      actaComite: avalComite.trim(),
      avalComite: avalComite.trim(),
      aprobacionConsejoNucleo: aprobacionConsejo.trim(),
    })
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="xl"
      ariaLabelledBy="cambio-tutor-title"
    >
      <Modal.Header>
        <div>
          <h2
            id="cambio-tutor-title"
            className="font-serif text-xl font-semibold text-ink"
          >
            Cambio Formal de Tutor
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {expediente.codigo} · {getApellidosYNombres(expediente.participante)}
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <Modal.Body className="space-y-4">
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 p-3 text-xs">
            <p className="font-medium text-ink-muted">Tutor Actual</p>
            <p className="mt-0.5 text-sm font-semibold text-ink">
              {expediente.tutor
                ? `${getNombreCompleto(expediente.tutor)} (${expediente.tutor.gradoAcademico})`
                : 'Sin tutor asignado'}
            </p>
            <p className="mt-0.5 text-ink-secondary">
              Grado mínimo requerido en {programaCfg.nivel}:{' '}
              <strong className="text-ink">
                {programaCfg.reglas.gradoMinimoTutor}
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="ct-fecha-solicitud" required>
                Fecha de Renuncia / Solicitud
              </Label>
              <Input
                id="ct-fecha-solicitud"
                type="date"
                value={fechaSolicitud}
                onChange={(e) => setFechaSolicitud(e.target.value)}
                className="mt-1 tabular-nums"
              />
            </div>

            <div>
              <Label htmlFor="ct-nuevo-tutor" required>
                Nuevo Tutor Designado
              </Label>
              <Select
                id="ct-nuevo-tutor"
                value={nuevoTutorId}
                error={Boolean(errors.nuevoTutorId)}
                onChange={(e) => {
                  setNuevoTutorId(e.target.value)
                  setErrors((prev) => ({ ...prev, nuevoTutorId: undefined }))
                }}
                className="mt-1"
              >
                <option value="">Selecciona nuevo tutor...</option>
                {candidatos.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {getApellidosYNombres(doc)} · {doc.gradoAcademico} (
                    {doc.procedencia})
                  </option>
                ))}
              </Select>
              <FieldError message={errors.nuevoTutorId} />
            </div>
          </div>

          {tutorSeleccionado?.procedencia === 'Externo' && (
            <p className="flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-info-border bg-info-bg px-3 py-2 text-xs text-info">
              <Info size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>
                Tutor externo (
                {tutorSeleccionado.institucionOrigen || 'Institución externa'}):
                verificar recaudos administrativos antes de formalizar.
              </span>
            </p>
          )}

          <div>
            <Label htmlFor="ct-motivo" required>
              Motivo de Sustitución
            </Label>
            <Textarea
              id="ct-motivo"
              rows={2}
              value={motivo}
              error={Boolean(errors.motivo)}
              onChange={(e) => {
                setMotivo(e.target.value)
                setErrors((prev) => ({ ...prev, motivo: undefined }))
              }}
              placeholder="Ej. Renuncia motivada del tutor anterior / Reasignación académica..."
              className="mt-1"
            />
            <FieldError message={errors.motivo} />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="ct-aval-comite" required>
                Aval del Comité Académico (Acta)
              </Label>
              <Input
                id="ct-aval-comite"
                value={avalComite}
                error={Boolean(errors.avalComite)}
                onChange={(e) => {
                  setAvalComite(e.target.value)
                  setErrors((prev) => ({ ...prev, avalComite: undefined }))
                }}
                placeholder="Ej. CA-MGRH-2026-021"
                className="mt-1 font-mono"
              />
              <FieldError message={errors.avalComite} />
            </div>

            <div>
              <Label htmlFor="ct-consejo-nucleo" required>
                Aprobación Consejo de Núcleo
              </Label>
              <Input
                id="ct-consejo-nucleo"
                value={aprobacionConsejo}
                error={Boolean(errors.aprobacionConsejo)}
                onChange={(e) => {
                  setAprobacionConsejo(e.target.value)
                  setErrors((prev) => ({
                    ...prev,
                    aprobacionConsejo: undefined,
                  }))
                }}
                placeholder="Ej. CN-TAC-2026-119"
                className="mt-1 font-mono"
              />
              <FieldError message={errors.aprobacionConsejo} />
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            Registrar Cambio de Tutor
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
