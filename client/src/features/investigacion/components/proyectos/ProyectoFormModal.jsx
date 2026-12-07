import { useMemo, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Textarea } from '../../../../components/ui/Textarea'
import { useParticipantes } from '../../../participantes/hooks/useParticipantes'
import { usePersonalAcademico } from '../../../personal-academico/hooks/usePersonalAcademico'
import { LINEAS_INVESTIGACION_POR_PROGRAMA } from '../../constants/investigacionConstants'
import {
  buildExpedienteSavePayload,
  buildInitialExpedienteForm,
  validateExpedienteForm,
} from '../../utils/investigacionFormHelpers'
import {
  getProgramaInvestigacionConfig,
  validarGradoTutor,
} from '../../utils/investigacionSelectors'
import { ProyectoConsignacionFields } from './ProyectoConsignacionFields'
import { ProyectoDatosBasicosFields } from './ProyectoDatosBasicosFields'

export function ProyectoFormModal({
  expediente = null,
  temaBanco = null,
  defaultPrograma = '',
  onClose,
  onSave,
}) {
  const isEditing = Boolean(expediente)
  const { participantes } = useParticipantes()
  const { personal } = usePersonalAcademico()

  const [form, setForm] = useState(() =>
    buildInitialExpedienteForm(expediente, temaBanco, defaultPrograma),
  )
  const [errors, setErrors] = useState({})

  const participantesElegibles = useMemo(
    () =>
      participantes.filter(
        (p) =>
          p.condicionAcademica !== 'Aspirante' &&
          p.condicionAcademica !== 'Retirado' &&
          p.condicionAcademica !== 'Egresado',
      ),
    [participantes],
  )

  const tutoresDisponibles = useMemo(
    () =>
      personal.filter(
        (doc) =>
          doc.roles.includes('Tutor') &&
          (doc.disponible || doc.id === form.tutorId),
      ),
    [personal, form.tutorId],
  )

  const programaCfg = getProgramaInvestigacionConfig(form.programa)
  const lineasPrograma =
    LINEAS_INVESTIGACION_POR_PROGRAMA[form.programa] ??
    programaCfg.lineasInvestigacion
  const validacionTutor = form.tutorNombres
    ? validarGradoTutor(form.tutorGrado, form.programa)
    : { valido: true, motivo: '' }

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const handleSelectParticipante = (partId) => {
    const selected = participantes.find((p) => p.id === partId)
    if (!selected) {
      updateField('participanteId', '')
      return
    }
    const lineas = LINEAS_INVESTIGACION_POR_PROGRAMA[selected.programa] ?? []
    const lineaSugerida =
      selected.trayectoria?.investigacion?.lineaInvestigacion || lineas[0] || ''

    setForm((prev) => ({
      ...prev,
      participanteId: selected.id,
      participanteExpediente: selected.expediente,
      participanteCedula: selected.cedula,
      participanteNombres: selected.nombres,
      participanteApellidos: selected.apellidos,
      participanteCohorte: selected.cohorte,
      programa: selected.programa,
      lineaInvestigacion: lineaSugerida,
      titulo:
        prev.titulo ||
        selected.trayectoria?.investigacion?.tituloTrabajo ||
        '',
    }))
    setErrors({})
  }

  const handleSelectPrograma = (nextPrograma) => {
    const lineas = LINEAS_INVESTIGACION_POR_PROGRAMA[nextPrograma] ?? []
    setForm((prev) => ({
      ...prev,
      programa: nextPrograma,
      lineaInvestigacion: lineas.includes(prev.lineaInvestigacion)
        ? prev.lineaInvestigacion
        : (lineas[0] ?? ''),
    }))
    setErrors((prev) => ({
      ...prev,
      tutorGrado: undefined,
      paginas: undefined,
    }))
  }

  const handleSelectTutor = (personalId) => {
    const selected = personal.find((doc) => doc.id === personalId)
    if (!selected) {
      setForm((prev) => ({
        ...prev,
        tutorId: '',
        tutorCedula: '',
        tutorNombres: '',
        tutorApellidos: '',
        tutorProcedencia: 'Interno',
        tutorInstitucion: '',
      }))
      return
    }
    setForm((prev) => ({
      ...prev,
      tutorId: selected.id,
      tutorCedula: selected.cedula,
      tutorNombres: selected.nombres,
      tutorApellidos: selected.apellidos,
      tutorGrado: selected.gradoAcademico,
      tutorProcedencia: selected.procedencia,
      tutorInstitucion: selected.institucionOrigen,
    }))
    setErrors((prev) => ({ ...prev, tutorGrado: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateExpedienteForm(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onSave(buildExpedienteSavePayload(form, expediente))
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="3xl"
      ariaLabelledBy="proyecto-form-title"
    >
      <Modal.Header>
        <div>
          <h2
            id="proyecto-form-title"
            className="font-serif text-xl font-semibold text-ink"
          >
            {isEditing
              ? `Editar Proyecto (${expediente.codigo})`
              : 'Registrar Proyecto de Investigación'}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Producto reglamentario: {programaCfg.reglas.tipoProducto} (
            {programaCfg.nivel})
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <Modal.Body className="space-y-4">
          <ProyectoDatosBasicosFields
            form={form}
            isEditing={isEditing}
            errors={errors}
            participantesElegibles={participantesElegibles}
            tutoresDisponibles={tutoresDisponibles}
            lineasPrograma={lineasPrograma}
            programaCfg={programaCfg}
            validacionTutor={validacionTutor}
            onSelectParticipante={handleSelectParticipante}
            onSelectPrograma={handleSelectPrograma}
            onSelectTutor={handleSelectTutor}
            onFieldChange={updateField}
          />

          <ProyectoConsignacionFields
            form={form}
            reglas={programaCfg.reglas}
            errors={errors}
            onFieldChange={updateField}
            onAddInforme={(nuevo) =>
              updateField('informesSemestrales', [
                ...form.informesSemestrales,
                nuevo,
              ])
            }
            onRemoveInforme={(infId) =>
              updateField(
                'informesSemestrales',
                form.informesSemestrales.filter((item) => item.id !== infId),
              )
            }
          />

          <div>
            <Label htmlFor="proy-obs">Observaciones</Label>
            <Textarea
              id="proy-obs"
              rows={2}
              value={form.observaciones}
              onChange={(e) => updateField('observaciones', e.target.value)}
              placeholder="Notas del Comité Académico o seguimiento del tutor..."
              className="mt-1"
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            {isEditing ? 'Guardar Cambios' : 'Registrar Proyecto'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
