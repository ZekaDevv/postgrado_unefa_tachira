import { useId, useRef, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import { ESTADOS_PERIODO } from '../../constants/programacionConstants'
import {
  buildInitialPeriodoForm,
  validatePeriodoForm,
} from '../../utils/programacionFormHelpers'

export function PeriodoFormModal({ periodo, periodos, onClose, onSave }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const isEditing = Boolean(periodo)

  const [form, setForm] = useState(() => buildInitialPeriodoForm(periodo))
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
    const nextErrors = validatePeriodoForm(
      form,
      periodos,
      periodo?.id ?? null,
    )
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    onSave(form, periodo?.id ?? null)
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="2xl"
    >
      <Modal.Header>
        <div>
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {isEditing
              ? 'Editar Período Académico'
              : 'Registrar Nuevo Período Académico'}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Define el código, estado operativo y fechas de inicio y culminación
            del período.
          </p>
        </div>
        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar formulario de período"
        />
      </Modal.Header>

      <form
        onSubmit={handleSubmit}
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
        noValidate
      >
        <Modal.Body className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <Label htmlFor="per-codigo" required className="mb-1">
                Código del período
              </Label>
              <Input
                id="per-codigo"
                value={form.codigo}
                error={Boolean(errors.codigo)}
                onChange={(e) => updateField('codigo', e.target.value)}
                placeholder="Ej. 2027-1"
                className="font-mono tabular-nums"
              />
              <FieldError message={errors.codigo} iconSize={12} />
            </div>

            <div className="sm:col-span-6">
              <Label htmlFor="per-nombre" required className="mb-1">
                Nombre institucional
              </Label>
              <Input
                id="per-nombre"
                value={form.nombre}
                error={Boolean(errors.nombre)}
                onChange={(e) => updateField('nombre', e.target.value)}
                placeholder="Ej. Período Académico 2027-I"
              />
              <FieldError message={errors.nombre} iconSize={12} />
            </div>

            <div className="sm:col-span-3">
              <Label htmlFor="per-estado" required className="mb-1">
                Estado operativo
              </Label>
              <Select
                id="per-estado"
                value={form.estado}
                onChange={(e) => updateField('estado', e.target.value)}
              >
                {ESTADOS_PERIODO.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <fieldset className="space-y-3 border-t border-edge pt-4">
            <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Fechas del Período
            </legend>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="per-inicio" required className="mb-1">
                  Inicio de clases
                </Label>
                <Input
                  id="per-inicio"
                  type="date"
                  value={form.inicioClases}
                  error={Boolean(errors.inicioClases)}
                  onChange={(e) => updateField('inicioClases', e.target.value)}
                  className="tabular-nums"
                />
                <FieldError message={errors.inicioClases} iconSize={12} />
              </div>

              <div>
                <Label htmlFor="per-fin" required className="mb-1">
                  Fin de clases
                </Label>
                <Input
                  id="per-fin"
                  type="date"
                  value={form.finClases}
                  error={Boolean(errors.finClases)}
                  onChange={(e) => updateField('finClases', e.target.value)}
                  className="tabular-nums"
                />
                <FieldError message={errors.finClases} iconSize={12} />
              </div>
            </div>
          </fieldset>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 px-3.5 py-2.5 text-sm text-ink">
            <input
              type="checkbox"
              checked={form.esActivo}
              onChange={(e) => updateField('esActivo', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
            />
            <span>
              <strong className="font-medium">
                Marcar como período académico vigente
              </strong>
              <span className="mt-0.5 block text-xs text-ink-muted">
                Al activarlo, se desmarcará automáticamente el período vigente
                anterior.
              </span>
            </span>
          </label>

          <div>
            <Label htmlFor="per-obs" className="mb-1">
              Observaciones
            </Label>
            <Textarea
              id="per-obs"
              rows={2}
              value={form.observaciones}
              onChange={(e) => updateField('observaciones', e.target.value)}
              placeholder="Notas sobre prórrogas, feriados o planificación..."
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            {isEditing ? 'Guardar Cambios' : 'Registrar Período'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
