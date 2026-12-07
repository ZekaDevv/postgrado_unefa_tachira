import { useId, useRef, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { PhotoUploadField } from '../../../../components/ui/PhotoUploadField'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import {
  ESTADOS_PROGRAMA,
  NIVELES_PROGRAMA,
} from '../../constants/administracionConstants'
import {
  buildProgramaFormState,
  validateProgramaForm,
} from '../../utils/administracionFormHelpers'

export function ProgramaFormModal({
  programa,
  existingProgramas,
  onClose,
  onSave,
}) {
  const titleId = useId()
  const closeRef = useRef(null)
  const isEditing = Boolean(programa)

  const [form, setForm] = useState(() => buildProgramaFormState(programa))
  const [errors, setErrors] = useState({})

  const handleFieldChange = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value }
      if (field === 'nivel' && !isEditing) {
        if (value === 'Doctorado') {
          next.ucMinimas = '45'
          next.permanenciaMaxAnios = '5'
        } else if (value === 'Maestría') {
          next.ucMinimas = '24'
          next.permanenciaMaxAnios = '4'
        }
      }
      return next
    })
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateProgramaForm(
      form,
      existingProgramas,
      programa?.id ?? null,
    )
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onSave({
      ...form,
      codigo: form.codigo.trim().toUpperCase(),
      ucMinimas: Number(form.ucMinimas),
      permanenciaMaxAnios: Number(form.permanenciaMaxAnios),
    })
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeRef}
      size="xl"
      className="max-h-[90dvh]"
    >
      <Modal.Header>
        <div>
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {isEditing ? 'Editar Programa Académico' : 'Registrar Nuevo Programa'}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Configura código, nivel, coordinación y parámetros del plan de estudios.
          </p>
        </div>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cerrar formulario de programa"
        />
      </Modal.Header>

      <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
        <Modal.Body className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <Label htmlFor="prg-codigo" required>
                Código oficial
              </Label>
              <Input
                id="prg-codigo"
                value={form.codigo}
                onChange={(e) => handleFieldChange('codigo', e.target.value)}
                placeholder="Ej. MGD"
                error={Boolean(errors.codigo)}
                className="font-mono uppercase"
              />
              <FieldError message={errors.codigo} />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="prg-nombre" required>
                Nombre oficial del programa
              </Label>
              <Input
                id="prg-nombre"
                value={form.nombre}
                onChange={(e) => handleFieldChange('nombre', e.target.value)}
                placeholder="Ej. Maestría en Gestión de Proyectos"
                error={Boolean(errors.nombre)}
              />
              <FieldError message={errors.nombre} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <Label htmlFor="prg-nivel" required>
                Nivel académico
              </Label>
              <Select
                id="prg-nivel"
                value={form.nivel}
                onChange={(e) => handleFieldChange('nivel', e.target.value)}
              >
                {NIVELES_PROGRAMA.map((nivel) => (
                  <option key={nivel} value={nivel}>
                    {nivel}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="prg-plan" required>
                Versión del plan
              </Label>
              <Input
                id="prg-plan"
                value={form.versionPlan}
                onChange={(e) => handleFieldChange('versionPlan', e.target.value)}
                placeholder="Ej. Plan 2026-A"
                error={Boolean(errors.versionPlan)}
              />
              <FieldError message={errors.versionPlan} />
            </div>

            <div>
              <Label htmlFor="prg-estado" required>
                Estado
              </Label>
              <Select
                id="prg-estado"
                value={form.estado}
                onChange={(e) => handleFieldChange('estado', e.target.value)}
              >
                {ESTADOS_PROGRAMA.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <Label htmlFor="prg-uc" required>
                UC mínimas
              </Label>
              <Input
                id="prg-uc"
                type="number"
                min={6}
                max={120}
                value={form.ucMinimas}
                onChange={(e) => handleFieldChange('ucMinimas', e.target.value)}
                error={Boolean(errors.ucMinimas)}
                className="tabular-nums"
              />
              <FieldError message={errors.ucMinimas} />
            </div>

            <div className="sm:col-span-1">
              <Label htmlFor="prg-permanencia" required>
                Permanencia máx. (años)
              </Label>
              <Input
                id="prg-permanencia"
                type="number"
                min={1}
                max={10}
                value={form.permanenciaMaxAnios}
                onChange={(e) =>
                  handleFieldChange('permanenciaMaxAnios', e.target.value)
                }
                error={Boolean(errors.permanenciaMaxAnios)}
                className="tabular-nums"
              />
              <FieldError message={errors.permanenciaMaxAnios} />
            </div>

            <div className="sm:col-span-1">
              <Label htmlFor="prg-coordinador" required>
                Coordinador designado
              </Label>
              <Input
                id="prg-coordinador"
                value={form.coordinador}
                onChange={(e) => handleFieldChange('coordinador', e.target.value)}
                placeholder="Ej. Dr. Alberto Salas"
                error={Boolean(errors.coordinador)}
              />
              <FieldError message={errors.coordinador} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="prg-vigencia-inicio">Inicio de designación</Label>
              <Input
                id="prg-vigencia-inicio"
                type="date"
                value={form.vigenciaInicio}
                onChange={(e) =>
                  handleFieldChange('vigenciaInicio', e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor="prg-vigencia-fin">Fin de designación</Label>
              <Input
                id="prg-vigencia-fin"
                type="date"
                value={form.vigenciaFin}
                onChange={(e) =>
                  handleFieldChange('vigenciaFin', e.target.value)
                }
                error={Boolean(errors.vigenciaFin)}
              />
              <FieldError message={errors.vigenciaFin} />
            </div>
          </div>

          <PhotoUploadField
            value={form.coordinadorFotoUrl}
            name={form.coordinador}
            onChange={(dataUrl) => handleFieldChange('coordinadorFotoUrl', dataUrl)}
            label="Fotografía del coordinador designado"
          />

          <div>
            <Label htmlFor="prg-observaciones">Observaciones</Label>
            <Textarea
              id="prg-observaciones"
              rows={2}
              value={form.observaciones}
              onChange={(e) => handleFieldChange('observaciones', e.target.value)}
              placeholder="Notas sobre líneas de investigación, menciones o resoluciones vigentes..."
            />
          </div>
        </Modal.Body>

        <Modal.Footer className="gap-2">
          <Button variant="secondary" size="md" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" size="md" type="submit">
            {isEditing ? 'Guardar Cambios' : 'Registrar Programa'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
