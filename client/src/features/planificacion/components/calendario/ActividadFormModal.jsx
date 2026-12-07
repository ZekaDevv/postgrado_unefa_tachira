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
  CATEGORIAS_ACTIVIDAD,
  ESTADOS_ACTIVIDAD,
  PERIODOS_PLANIFICACION,
  PROGRAMAS_PLANIFICACION,
  RESPONSABLES_SUGERIDOS,
} from '../../constants/planificacionConstants'
import {
  buildActividadFormState,
  validateActividadForm,
} from '../../utils/planificacionFormHelpers'

export function ActividadFormModal({
  actividad,
  defaultPrograma = '',
  onClose,
  onSave,
}) {
  const titleId = useId()
  const isEditing = Boolean(actividad)

  const [form, setForm] = useState(() =>
    buildActividadFormState(actividad, defaultPrograma),
  )
  const [errors, setErrors] = useState({})

  const updateField = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'fechaInicio' && (!prev.fechaFin || prev.fechaFin < value)) {
        next.fechaFin = value
      }
      return next
    })
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateActividadForm(form)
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
              {actividad.id}
            </p>
          )}
          <h2
            id={titleId}
            className="mt-0.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {isEditing ? 'Editar Actividad' : 'Programar Nueva Actividad'}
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
            <Label htmlFor="act-titulo" required className="mb-1">
              Título de la actividad
            </Label>
            <Input
              id="act-titulo"
              value={form.titulo}
              error={Boolean(errors.titulo)}
              onChange={(e) => updateField('titulo', e.target.value)}
              placeholder="Ej. Sesión Ordinaria de Consejo de Núcleo"
            />
            <FieldError message={errors.titulo} />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <Label htmlFor="act-categoria" className="mb-1">
                Categoría
              </Label>
              <Select
                id="act-categoria"
                value={form.categoria}
                onChange={(e) => updateField('categoria', e.target.value)}
              >
                {CATEGORIAS_ACTIVIDAD.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="act-periodo" className="mb-1">
                Período
              </Label>
              <Select
                id="act-periodo"
                value={form.periodo}
                onChange={(e) => updateField('periodo', e.target.value)}
              >
                {PERIODOS_PLANIFICACION.map((per) => (
                  <option key={per} value={per}>
                    {per}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="act-estado" className="mb-1">
                Estado
              </Label>
              <Select
                id="act-estado"
                value={form.estado}
                onChange={(e) => updateField('estado', e.target.value)}
              >
                {ESTADOS_ACTIVIDAD.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="act-programa" className="mb-1">
                Programa / Alcance
              </Label>
              <Select
                id="act-programa"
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
              <Label htmlFor="act-responsable" required className="mb-1">
                Persona responsable
              </Label>
              <Input
                id="act-responsable"
                list="planificacion-responsables-list"
                value={form.responsable}
                error={Boolean(errors.responsable)}
                onChange={(e) => updateField('responsable', e.target.value)}
                placeholder="Ej. Dra. Marisol Castellanos"
              />
              <datalist id="planificacion-responsables-list">
                {RESPONSABLES_SUGERIDOS.map((resp) => (
                  <option key={resp} value={resp} />
                ))}
              </datalist>
              <FieldError message={errors.responsable} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="act-cargo" className="mb-1">
                Cargo del responsable
              </Label>
              <Input
                id="act-cargo"
                value={form.responsableCargo}
                onChange={(e) =>
                  updateField('responsableCargo', e.target.value)
                }
                placeholder="Ej. Jefe del Área de Postgrado"
              />
            </div>

            <div>
              <Label htmlFor="act-lugar" className="mb-1">
                Lugar
              </Label>
              <Input
                id="act-lugar"
                value={form.lugar}
                onChange={(e) => updateField('lugar', e.target.value)}
                placeholder="Ej. Sala de Postgrado — Piso 2"
              />
            </div>
          </div>

          <PhotoUploadField
            value={form.responsableFotoUrl}
            name={form.responsable}
            onChange={(dataUrl) => updateField('responsableFotoUrl', dataUrl)}
            label="Fotografía del responsable"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <Label htmlFor="act-fecha-inicio" required className="mb-1">
                Fecha inicio
              </Label>
              <Input
                id="act-fecha-inicio"
                type="date"
                value={form.fechaInicio}
                error={Boolean(errors.fechaInicio)}
                onChange={(e) => updateField('fechaInicio', e.target.value)}
                className="tabular-nums"
              />
              <FieldError message={errors.fechaInicio} />
            </div>

            <div>
              <Label htmlFor="act-fecha-fin" className="mb-1">
                Fecha cierre
              </Label>
              <Input
                id="act-fecha-fin"
                type="date"
                value={form.fechaFin}
                error={Boolean(errors.fechaFin)}
                onChange={(e) => updateField('fechaFin', e.target.value)}
                className="tabular-nums"
              />
              <FieldError message={errors.fechaFin} />
            </div>

            <div>
              <Label htmlFor="act-hora" className="mb-1">
                Hora
              </Label>
              <Input
                id="act-hora"
                type="time"
                value={form.hora}
                onChange={(e) => updateField('hora', e.target.value)}
                className="tabular-nums"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="act-desc" className="mb-1">
              Descripción
            </Label>
            <Textarea
              id="act-desc"
              rows={2}
              value={form.descripcion}
              onChange={(e) => updateField('descripcion', e.target.value)}
              placeholder="Objetivos, asistentes o detalles de la actividad..."
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            {isEditing ? 'Guardar Cambios' : 'Guardar Actividad'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
