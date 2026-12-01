import { useId, useRef, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import { ESTADOS_PERIODO } from '../../constants/administracionConstants'
import {
  buildPeriodoFormState,
  validatePeriodoForm,
} from '../../utils/administracionFormHelpers'

export function PeriodoFormModal({
  periodo,
  existingPeriodos,
  onClose,
  onSave,
}) {
  const titleId = useId()
  const closeRef = useRef(null)
  const isEditing = Boolean(periodo)

  const [form, setForm] = useState(() => buildPeriodoFormState(periodo))
  const [errors, setErrors] = useState({})

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validatePeriodoForm(
      form,
      existingPeriodos,
      periodo?.id ?? null,
    )
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onSave(form)
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeRef}
      size="lg"
      className="max-h-[90dvh]"
    >
      <Modal.Header>
        <div>
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {isEditing ? 'Editar Período Académico' : 'Registrar Período y Cohorte'}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Define código, cohorte asociada, calendario y vigencia operativa.
          </p>
        </div>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cerrar formulario de período"
        />
      </Modal.Header>

      <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
        <Modal.Body className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <Label htmlFor="per-codigo" required>
                Código
              </Label>
              <Input
                id="per-codigo"
                value={form.codigo}
                onChange={(e) => handleChange('codigo', e.target.value)}
                placeholder="Ej. 2027-2"
                error={Boolean(errors.codigo)}
                className="font-mono"
              />
              <FieldError message={errors.codigo} />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="per-nombre" required>
                Denominación del período
              </Label>
              <Input
                id="per-nombre"
                value={form.nombre}
                onChange={(e) => handleChange('nombre', e.target.value)}
                placeholder="Ej. Segundo Período Académico 2027"
                error={Boolean(errors.nombre)}
              />
              <FieldError message={errors.nombre} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="per-cohorte" required>
                Cohorte asociada
              </Label>
              <Input
                id="per-cohorte"
                value={form.cohorte}
                onChange={(e) => handleChange('cohorte', e.target.value)}
                placeholder="Ej. Cohorte 2027-II"
                error={Boolean(errors.cohorte)}
              />
              <FieldError message={errors.cohorte} />
            </div>

            <div>
              <Label htmlFor="per-estado" required>
                Estado
              </Label>
              <Select
                id="per-estado"
                value={form.estado}
                onChange={(e) => handleChange('estado', e.target.value)}
              >
                {ESTADOS_PERIODO.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="per-inicio" required>
                Fecha de inicio
              </Label>
              <Input
                id="per-inicio"
                type="date"
                value={form.fechaInicio}
                onChange={(e) => handleChange('fechaInicio', e.target.value)}
                error={Boolean(errors.fechaInicio)}
              />
              <FieldError message={errors.fechaInicio} />
            </div>

            <div>
              <Label htmlFor="per-fin" required>
                Fecha de cierre
              </Label>
              <Input
                id="per-fin"
                type="date"
                value={form.fechaFin}
                onChange={(e) => handleChange('fechaFin', e.target.value)}
                error={Boolean(errors.fechaFin)}
              />
              <FieldError message={errors.fechaFin} />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3.5 py-2.5 text-sm text-ink">
            <input
              type="checkbox"
              checked={form.calendarioAprobado}
              onChange={(e) =>
                handleChange('calendarioAprobado', e.target.checked)
              }
              className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
            />
            <span>Calendario académico aprobado por el núcleo</span>
          </label>

          <div>
            <Label htmlFor="per-observaciones">Observaciones</Label>
            <Textarea
              id="per-observaciones"
              rows={2}
              value={form.observaciones}
              onChange={(e) => handleChange('observaciones', e.target.value)}
              placeholder="Notas sobre inscripciones, oferta o cierre de actas..."
            />
          </div>
        </Modal.Body>

        <Modal.Footer className="gap-2">
          <Button variant="secondary" size="md" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" size="md" type="submit">
            {isEditing ? 'Guardar Cambios' : 'Registrar Período'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
