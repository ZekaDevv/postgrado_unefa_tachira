import { useId, useRef, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { PhotoUploadField } from '../../../../components/ui/PhotoUploadField'
import {
  getApellidosYNombres,
  getProgramaConfig,
} from '../../utils/participantesSelectors'
import {
  buildTrayectoriaFormState,
  buildTrayectoriaSavePayload,
  validateTrayectoriaForm,
} from '../../utils/trayectoriaFormHelpers'
import { TrayectoriaAsignaturasEditor } from './TrayectoriaAsignaturasEditor'
import { TrayectoriaRendimientoFields } from './TrayectoriaRendimientoFields'

export function TrayectoriaFormModal({ participante, onClose, onSave }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  const [form, setForm] = useState(() =>
    buildTrayectoriaFormState(participante),
  )
  const [errors, setErrors] = useState({})

  if (!participante || !form) return null

  const programaCfg = getProgramaConfig(participante.programa)

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const handleAddAsignatura = (record) => {
    setForm((prev) => ({
      ...prev,
      asignaturasCursadas: [...prev.asignaturasCursadas, record],
    }))
  }

  const handleRemoveAsignatura = (index) => {
    setForm((prev) => ({
      ...prev,
      asignaturasCursadas: prev.asignaturasCursadas.filter(
        (_, idx) => idx !== index,
      ),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateTrayectoriaForm(form, programaCfg)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSave(participante.id, buildTrayectoriaSavePayload(form, participante))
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
        <div className="min-w-0">
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {participante.expediente} · {participante.cedula}
          </p>
          <h2
            id={titleId}
            className="mt-0.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            Actualizar Trayectoria — {getApellidosYNombres(participante)}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {participante.programa} · Cohorte {participante.cohorte}
          </p>
        </div>
        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar formulario"
        />
      </Modal.Header>

      <form
        onSubmit={handleSubmit}
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
        noValidate
      >
        <Modal.Body className="space-y-5">
          <PhotoUploadField
            value={form.fotoUrl}
            name={`${participante.nombres} ${participante.apellidos}`.trim()}
            onChange={(dataUrl) => updateField('fotoUrl', dataUrl)}
            label="Fotografía del participante"
          />

          <TrayectoriaRendimientoFields
            form={form}
            errors={errors}
            programaCfg={programaCfg}
            onUpdateField={updateField}
          />

          <TrayectoriaAsignaturasEditor
            asignaturas={form.asignaturasCursadas}
            onAddAsignatura={handleAddAsignatura}
            onRemoveAsignatura={handleRemoveAsignatura}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            Guardar Cambios
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
