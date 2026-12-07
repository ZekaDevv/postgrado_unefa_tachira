import { useId, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { PhotoUploadField } from '../../../../components/ui/PhotoUploadField'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import {
  ESTADOS_COMPROMISO,
  ORIGENES_COMPROMISO,
  PROGRAMAS_PLANIFICACION,
  RESPONSABLES_SUGERIDOS,
} from '../../constants/planificacionConstants'
import {
  buildCompromisoFormState,
  validateCompromisoForm,
} from '../../utils/planificacionFormHelpers'

export function CompromisoFormModal({
  compromiso,
  defaultPrograma = '',
  onClose,
  onSave,
}) {
  const titleId = useId()
  const isEditing = Boolean(compromiso)

  const [form, setForm] = useState(() =>
    buildCompromisoFormState(compromiso, defaultPrograma),
  )
  const [errors, setErrors] = useState({})

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateCompromisoForm(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onSave(form)
  }

  return (
    <Modal isOpen onClose={onClose} ariaLabelledBy={titleId} size="2xl">
      <Modal.Header>
        <div>
          {isEditing && (
            <p className="font-mono text-xs text-ink-muted tabular-nums">
              {compromiso.id}
            </p>
          )}
          <h2
            id={titleId}
            className="mt-0.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {isEditing ? 'Editar Compromiso' : 'Registrar Compromiso o Acuerdo'}
          </h2>
        </div>
        <Modal.CloseButton onClick={onClose} ariaLabel="Cerrar formulario" />
      </Modal.Header>

      <form
        onSubmit={handleSubmit}
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
        noValidate
      >
        <Modal.Body className="space-y-4">
          <div>
            <Label htmlFor="comp-titulo" required className="mb-1">
              Título del compromiso o acuerdo
            </Label>
            <Input
              id="comp-titulo"
              value={form.titulo}
              error={Boolean(errors.titulo)}
              onChange={(e) => updateField('titulo', e.target.value)}
              placeholder="Ej. Remitir terna de jurados externos al Consejo de Núcleo"
            />
            <FieldError message={errors.titulo} />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="comp-origen" className="mb-1">
                Instancia de origen
              </Label>
              <Select
                id="comp-origen"
                value={form.origen}
                onChange={(e) => updateField('origen', e.target.value)}
              >
                {ORIGENES_COMPROMISO.map((orig) => (
                  <option key={orig} value={orig}>
                    {orig}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="comp-estado" className="mb-1">
                Estado
              </Label>
              <Select
                id="comp-estado"
                value={form.estado}
                onChange={(e) => updateField('estado', e.target.value)}
              >
                {ESTADOS_COMPROMISO.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="comp-programa" className="mb-1">
                Programa / Alcance
              </Label>
              <Select
                id="comp-programa"
                value={form.programa}
                onChange={(e) => updateField('programa', e.target.value)}
              >
                {PROGRAMAS_PLANIFICACION.map((prog) => (
                  <option key={prog} value={prog}>
                    {prog}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="comp-responsable" required className="mb-1">
                Persona responsable
              </Label>
              <Input
                id="comp-responsable"
                list="compromisos-responsables-list"
                value={form.responsable}
                error={Boolean(errors.responsable)}
                onChange={(e) => updateField('responsable', e.target.value)}
                placeholder="Ej. Dra. Carmen Elena Rivas"
              />
              <datalist id="compromisos-responsables-list">
                {RESPONSABLES_SUGERIDOS.map((resp) => (
                  <option key={resp} value={resp} />
                ))}
              </datalist>
              <FieldError message={errors.responsable} />
            </div>
          </div>

          <div>
            <Label htmlFor="comp-cargo" className="mb-1">
              Cargo del responsable
            </Label>
            <Input
              id="comp-cargo"
              value={form.responsableCargo}
              onChange={(e) => updateField('responsableCargo', e.target.value)}
              placeholder="Ej. Coordinadora de Doctorado DIE"
            />
          </div>

          <PhotoUploadField
            value={form.responsableFotoUrl}
            name={form.responsable}
            onChange={(dataUrl) => updateField('responsableFotoUrl', dataUrl)}
            label="Fotografía del responsable"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="comp-fecha-prev" required className="mb-1">
                Fecha prevista
              </Label>
              <Input
                id="comp-fecha-prev"
                type="date"
                value={form.fechaPrevista}
                error={Boolean(errors.fechaPrevista)}
                onChange={(e) => updateField('fechaPrevista', e.target.value)}
                className="tabular-nums"
              />
              <FieldError message={errors.fechaPrevista} />
            </div>

            <div>
              <Label htmlFor="comp-fecha-cump" className="mb-1">
                Fecha de cumplimiento (si cerró)
              </Label>
              <Input
                id="comp-fecha-cump"
                type="date"
                value={form.fechaCumplimiento}
                onChange={(e) =>
                  updateField('fechaCumplimiento', e.target.value)
                }
                className="tabular-nums"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="comp-desc" className="mb-1">
              Descripción / Alcance del acuerdo
            </Label>
            <Textarea
              id="comp-desc"
              rows={2}
              value={form.descripcion}
              onChange={(e) => updateField('descripcion', e.target.value)}
              placeholder="Detalles, entregables esperados o involucrados..."
            />
          </div>

          <div>
            <Label
              htmlFor="comp-evidencia"
              required={form.estado === 'Cumplido'}
              className="mb-1"
            >
              Evidencia documental
            </Label>
            <Input
              id="comp-evidencia"
              value={form.evidencia}
              error={Boolean(errors.evidencia)}
              onChange={(e) => updateField('evidencia', e.target.value)}
              placeholder="Ej. Oficio MCJ-2026-041 o acta firmada"
            />
            <FieldError message={errors.evidencia} />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            {isEditing ? 'Guardar Cambios' : 'Registrar Compromiso'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
