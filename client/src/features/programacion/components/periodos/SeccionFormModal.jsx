import { useId, useMemo, useRef, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Textarea } from '../../../../components/ui/Textarea'
import {
  buildInitialSeccionForm,
  validateSeccionForm,
} from '../../utils/programacionFormHelpers'
import { parseAulaNumero } from '../../utils/programacionNormalizer'
import {
  detectarChoquesHorario,
  isGradoDocenteInferior,
} from '../../utils/programacionSelectors'
import { SeccionDatosFields } from './SeccionDatosFields'
import { SeccionDocenteHorarioFields } from './SeccionDocenteHorarioFields'

export function SeccionFormModal({
  seccion,
  preselectedCohorteId = '',
  periodo,
  cohortesPeriodo,
  seccionesPeriodo,
  docentes,
  docentesById,
  onClose,
  onSave,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const isEditing = Boolean(seccion)

  const [form, setForm] = useState(() =>
    buildInitialSeccionForm(seccion, {
      cohorteId: preselectedCohorteId,
      cohortesPeriodo,
    }),
  )
  const [errors, setErrors] = useState({})

  const selectedCohorte = useMemo(
    () => cohortesPeriodo.find((c) => c.id === form.cohorteId) ?? null,
    [cohortesPeriodo, form.cohorteId],
  )

  const docenteSeleccionado = form.docenteId
    ? (docentesById[form.docenteId] ?? null)
    : null

  const gradoInferior = Boolean(
    docenteSeleccionado &&
      selectedCohorte &&
      isGradoDocenteInferior(
        docenteSeleccionado.gradoAcademico,
        selectedCohorte.nivelPrograma,
      ),
  )

  const choquesEnVivo = useMemo(() => {
    const draftSeccion = {
      id: seccion?.id ?? '__draft__',
      periodoId: periodo.id,
      estado: form.estado,
      horarios: form.horarios.map((h) => ({
        ...h,
        aulaNumero: parseAulaNumero(h.aulaNumero),
      })),
      docente: { docenteId: form.docenteId },
    }
    return detectarChoquesHorario(draftSeccion, seccionesPeriodo)
  }, [
    seccion?.id,
    periodo.id,
    form.estado,
    form.horarios,
    form.docenteId,
    seccionesPeriodo,
  ])

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const handleAddHorario = () => {
    setForm((prev) => ({
      ...prev,
      horarios: [
        ...prev.horarios,
        { horaInicio: '08:00', horaFin: '12:00', aulaNumero: '' },
      ],
    }))
    setErrors((prev) => {
      if (!prev.horarios) return prev
      const next = { ...prev }
      delete next.horarios
      return next
    })
  }

  const handleUpdateHorario = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      horarios: prev.horarios.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item,
      ),
    }))
    setErrors((prev) => {
      if (!prev.horarios) return prev
      const next = { ...prev }
      delete next.horarios
      return next
    })
  }

  const handleRemoveHorario = (index) => {
    setForm((prev) => ({
      ...prev,
      horarios: prev.horarios.filter((_, idx) => idx !== index),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateSeccionForm(
      form,
      seccionesPeriodo,
      periodo.id,
      seccion?.id ?? null,
    )
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSave(
      form,
      {
        periodoId: periodo.id,
        cohorte: selectedCohorte,
        docenteSeleccionado,
      },
      seccion?.id ?? null,
    )
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="3xl"
    >
      <Modal.Header>
        <div>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            Período {periodo.codigo} — {periodo.nombre}
          </p>
          <h2
            id={titleId}
            className="mt-0.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {isEditing
              ? `Editar Sección ${seccion.codigoAsignatura} (Sec. ${seccion.seccion})`
              : 'Registrar Nueva Sección en Oferta'}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Configura la unidad curricular, docente asignado y horarios
            sabatinos por número de aula.
          </p>
        </div>
        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar formulario de sección"
        />
      </Modal.Header>

      <form
        onSubmit={handleSubmit}
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
        noValidate
      >
        <Modal.Body className="space-y-5">
          <SeccionDatosFields
            form={form}
            errors={errors}
            cohortesPeriodo={cohortesPeriodo}
            selectedCohorte={selectedCohorte}
            onUpdateField={updateField}
          />

          <SeccionDocenteHorarioFields
            form={form}
            errors={errors}
            docentes={docentes}
            docenteSeleccionado={docenteSeleccionado}
            gradoInferior={gradoInferior}
            choquesEnVivo={choquesEnVivo}
            onUpdateField={updateField}
            onAddHorario={handleAddHorario}
            onUpdateHorario={handleUpdateHorario}
            onRemoveHorario={handleRemoveHorario}
          />

          <div className="border-t border-edge pt-4">
            <Label htmlFor="sec-obs" className="mb-1">
              Observaciones de programación
            </Label>
            <Textarea
              id="sec-obs"
              rows={2}
              value={form.observaciones}
              onChange={(e) => updateField('observaciones', e.target.value)}
              placeholder="Notas sobre disponibilidad de aula, quórum o asignación docente..."
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            {isEditing ? 'Guardar Cambios' : 'Crear Sección'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
