import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import {
  buildInitialPersonalFormState,
  buildPersonalSavePayload,
  validatePersonalForm,
} from '../../utils/personalFormHelpers'
import { PersonalAdscripcionSection } from './PersonalAdscripcionSection'
import { PersonalIdentificacionSection } from './PersonalIdentificacionSection'
import { PersonalPerfilSection } from './PersonalPerfilSection'

function PersonalFormContent({
  initialData,
  existingRecords,
  onClose,
  onSave,
}) {
  const isEditMode = Boolean(initialData?.id)
  const titleId = useId()
  const formBodyRef = useRef(null)
  const closeButtonRef = useRef(null)

  const [form, setForm] = useState(() =>
    buildInitialPersonalFormState(initialData),
  )
  const [errors, setErrors] = useState({})

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    clearError(field)
  }

  const handleCedulaNumChange = (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 8)
    setForm((prev) => ({ ...prev, cedulaNum: digitsOnly }))
    clearError('cedula')
  }

  const handleTelefonoNumChange = (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 7)
    setForm((prev) => ({ ...prev, telefonoNum: digitsOnly }))
    clearError('telefono')
  }

  const handleProcedenciaChange = (value) => {
    setForm((prev) => ({
      ...prev,
      procedencia: value,
      condicion:
        value === 'Externo' && prev.condicion === 'Ordinario'
          ? 'Invitado'
          : prev.condicion,
    }))
    clearError('procedencia')
    clearError('institucionOrigen')
    clearError('recaudosExterno')
  }

  const handleRecaudoToggle = (key) => {
    setForm((prev) => ({
      ...prev,
      recaudosExterno: {
        ...prev.recaudosExterno,
        [key]: !prev.recaudosExterno[key],
      },
    }))
    clearError('recaudosExterno')
  }

  const handleArrayToggle = (field, value) => {
    setForm((prev) => {
      const exists = prev[field].includes(value)
      const nextValues = exists
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value]
      return { ...prev, [field]: nextValues }
    })
    clearError(field)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validatePersonalForm(
      form,
      existingRecords,
      initialData?.id,
    )
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstErrorField = Object.keys(nextErrors)[0]
      const target = formBodyRef.current?.querySelector(
        `[data-field="${firstErrorField}"]`,
      )
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      target?.focus?.()
      return
    }

    onSave(buildPersonalSavePayload(form))
  }

  return (
    <>
      <Modal.Header className="items-center">
        <div>
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {isEditMode
              ? 'Editar Personal Académico'
              : 'Registrar Personal Académico'}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Registro institucional para docencia, tutorías, jurados y comités.
          </p>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar"
          className="h-8 w-8"
        />
      </Modal.Header>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
      >
        <Modal.Body ref={formBodyRef} className="space-y-5">
          <PersonalIdentificacionSection
            form={form}
            errors={errors}
            onFieldChange={handleFieldChange}
            onCedulaNacChange={(val) =>
              setForm((prev) => ({ ...prev, cedulaNac: val }))
            }
            onCedulaNumChange={handleCedulaNumChange}
            onTelefonoCodChange={(val) =>
              setForm((prev) => ({ ...prev, telefonoCod: val }))
            }
            onTelefonoNumChange={handleTelefonoNumChange}
          />

          <PersonalPerfilSection
            form={form}
            errors={errors}
            onFieldChange={handleFieldChange}
            onProcedenciaChange={handleProcedenciaChange}
            onDisponibleChange={(checked) =>
              setForm((prev) => ({ ...prev, disponible: checked }))
            }
            onRecaudoToggle={handleRecaudoToggle}
          />

          <PersonalAdscripcionSection
            form={form}
            errors={errors}
            onArrayToggle={handleArrayToggle}
          />
        </Modal.Body>

        <Modal.Footer className="gap-3 bg-surface-subtle/50">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            {isEditMode ? 'Guardar cambios' : 'Registrar personal'}
          </Button>
        </Modal.Footer>
      </form>
    </>
  )
}

export function PersonalFormModal({
  isOpen,
  initialData = null,
  existingRecords = [],
  onClose,
  onSave,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel={
        initialData
          ? 'Editar Personal Académico'
          : 'Registrar Personal Académico'
      }
      size="3xl"
    >
      <PersonalFormContent
        key={initialData?.id ?? 'new'}
        initialData={initialData}
        existingRecords={existingRecords}
        onClose={onClose}
        onSave={onSave}
      />
    </Modal>
  )
}
