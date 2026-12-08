import { useId, useRef, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Textarea } from '../../../../components/ui/Textarea'
import {
  buildAdmisionSavePayload,
  buildInitialAdmisionForm,
  validateAdmisionForm,
} from '../../utils/admisionFormHelpers'
import {
  getProgramaConfig,
  getRecaudosRequeridosPorOrigen,
} from '../../utils/participantesSelectors'
import { ChecklistToggleItem } from '../shared/ChecklistToggleItem'
import { AdmisionIdentificacionFields } from './AdmisionIdentificacionFields'
import { AdmisionPostulacionFields } from './AdmisionPostulacionFields'

export function AdmisionFormModal({
  participante,
  defaultPrograma = '',
  onClose,
  onSave,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const isEditing = Boolean(participante)

  const [form, setForm] = useState(() =>
    buildInitialAdmisionForm(participante, defaultPrograma),
  )
  const [errors, setErrors] = useState({})

  const programaCfg = getProgramaConfig(form.programa)
  const recaudosRequeridos = getRecaudosRequeridosPorOrigen(
    form.origenTitulo,
    form.esExtranjeroResidente,
  )
  const recaudosCompletados = recaudosRequeridos.filter((item) =>
    Boolean(form.recaudos[item.key]),
  ).length

  const updateField = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'programa') {
        const nextCfg = getProgramaConfig(value)
        if (!nextCfg.lineasInvestigacion.includes(prev.lineaInvestigacion)) {
          next.lineaInvestigacion = nextCfg.lineasInvestigacion[0]
        }
      }
      if (key === 'origenTitulo') {
        if (value === 'UNEFA' && !prev.universidadOrigen.trim()) {
          next.universidadOrigen = 'UNEFA — Núcleo Táchira'
        }
        if (value !== 'Extranjero') {
          next.esExtranjeroResidente = false
        }
      }
      return next
    })
    setErrors((prev) => {
      const errorKey =
        key === 'cedulaPrefijo' || key === 'cedulaNumero'
          ? 'cedula'
          : key === 'telefonoCodigo' || key === 'telefonoNumero'
            ? 'telefono'
            : key
      if (!prev[errorKey]) return prev
      const next = { ...prev }
      delete next[errorKey]
      return next
    })
  }

  const toggleRecaudo = (key) => {
    setForm((prev) => ({
      ...prev,
      recaudos: {
        ...prev.recaudos,
        [key]: !prev.recaudos[key],
      },
    }))
  }

  const toggleAllRecaudos = () => {
    const allChecked = recaudosCompletados === recaudosRequeridos.length
    setForm((prev) => {
      const nextRecaudos = { ...prev.recaudos }
      recaudosRequeridos.forEach((item) => {
        nextRecaudos[item.key] = !allChecked
      })
      return { ...prev, recaudos: nextRecaudos }
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateAdmisionForm(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSave(buildAdmisionSavePayload(form, participante))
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
          {isEditing && (
            <p className="font-mono text-xs text-ink-muted tabular-nums">
              {participante.expediente}
            </p>
          )}
          <h2
            id={titleId}
            className="mt-0.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {isEditing
              ? 'Editar Registro de Admisión'
              : 'Registrar Nuevo Aspirante'}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Completa los datos de identificación, procedencia académica y
            verificación de recaudos.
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
          <AdmisionIdentificacionFields
            form={form}
            errors={errors}
            onUpdateField={updateField}
          />

          <AdmisionPostulacionFields
            form={form}
            errors={errors}
            programaCfg={programaCfg}
            onUpdateField={updateField}
          />

          <fieldset className="space-y-2.5 border-t border-edge pt-4">
            <div className="flex items-center justify-between gap-2">
              <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Recaudos Exigidos ({recaudosCompletados}/
                {recaudosRequeridos.length})
              </legend>
              <button
                type="button"
                onClick={toggleAllRecaudos}
                className="text-xs font-medium text-accent hover:text-accent-hover"
              >
                {recaudosCompletados === recaudosRequeridos.length
                  ? 'Desmarcar todos'
                  : 'Marcar todos'}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {recaudosRequeridos.map((item) => (
                <ChecklistToggleItem
                  key={item.key}
                  checked={Boolean(form.recaudos[item.key])}
                  label={item.label}
                  onToggle={() => toggleRecaudo(item.key)}
                  className="py-2"
                />
              ))}
            </div>
          </fieldset>

          <div className="border-t border-edge pt-4">
            <Label htmlFor="adm-obs" className="mb-1">
              Observaciones del expediente
            </Label>
            <Textarea
              id="adm-obs"
              rows={2}
              value={form.observaciones}
              onChange={(e) => updateField('observaciones', e.target.value)}
              placeholder="Notas sobre recaudos pendientes, entrevista o acuerdos del Comité..."
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            {isEditing ? 'Guardar Cambios' : 'Registrar Aspirante'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
