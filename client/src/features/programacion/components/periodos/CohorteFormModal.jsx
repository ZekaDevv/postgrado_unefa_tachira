import { useId, useRef, useState } from 'react'
import { Info } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import { ESTADOS_COHORTE } from '../../constants/programacionConstants'
import {
  buildInitialCohorteForm,
  validateCohorteForm,
} from '../../utils/programacionFormHelpers'

export function CohorteFormModal({
  cohorte,
  preselectedProgramaId = '',
  programas,
  cohortes,
  periodo,
  seccionesCount = 0,
  onClose,
  onSave,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const isEditing = Boolean(cohorte)

  const [form, setForm] = useState(() =>
    buildInitialCohorteForm(cohorte, periodo, preselectedProgramaId),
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
    const nextErrors = validateCohorteForm(
      form,
      cohortes,
      periodo.id,
      cohorte?.id ?? null,
    )
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    onSave(form, periodo.id, cohorte?.id ?? null)
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="xl"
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
              ? 'Editar Cohorte del Período'
              : 'Habilitar Cohorte en el Período'}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Registra el programa, código de cohorte, término y estado operativo
            para el período.
          </p>
        </div>
        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar formulario de cohorte"
        />
      </Modal.Header>

      <form
        onSubmit={handleSubmit}
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
        noValidate
      >
        <Modal.Body className="space-y-4">
          {isEditing && seccionesCount > 0 && (
            <div className="flex items-start gap-2 rounded-[var(--radius-md)] border border-info-border bg-info-bg px-3 py-2 text-xs text-info">
              <Info
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />
              <span>
                Esta cohorte tiene <strong>{seccionesCount}</strong> secciones
                vinculadas. Cualquier cambio se sincronizará en su oferta; para
                inactivarla sin perder trazabilidad, cambia su estado a{' '}
                <strong>Cerrada</strong>.
              </span>
            </div>
          )}

          <div>
            <Label htmlFor="coh-programa" required className="mb-1">
              Programa de Postgrado
            </Label>
            <Select
              id="coh-programa"
              value={form.programaId}
              error={Boolean(errors.programaId)}
              onChange={(e) => updateField('programaId', e.target.value)}
            >
              {programas.map((prog) => (
                <option key={prog.id} value={prog.id}>
                  {prog.id} — {prog.nombre}
                </option>
              ))}
            </Select>
            <FieldError message={errors.programaId} iconSize={12} />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <Label htmlFor="coh-codigo" required className="mb-1">
                Código de cohorte
              </Label>
              <Input
                id="coh-codigo"
                value={form.codigoCohorte}
                error={Boolean(errors.codigoCohorte)}
                onChange={(e) => updateField('codigoCohorte', e.target.value)}
                placeholder="Ej. 2026-I"
                className="font-mono tabular-nums"
              />
              <FieldError message={errors.codigoCohorte} iconSize={12} />
            </div>

            <div>
              <Label htmlFor="coh-termino" required className="mb-1">
                Término actual
              </Label>
              <Input
                id="coh-termino"
                type="number"
                min={1}
                max={12}
                value={form.termino}
                error={Boolean(errors.termino)}
                onChange={(e) => updateField('termino', e.target.value)}
                className="tabular-nums"
              />
              <FieldError message={errors.termino} iconSize={12} />
            </div>

            <div>
              <Label htmlFor="coh-cupo" required className="mb-1">
                Cupo referencial
              </Label>
              <Input
                id="coh-cupo"
                type="number"
                min={1}
                max={200}
                value={form.cupoReferencial}
                error={Boolean(errors.cupoReferencial)}
                onChange={(e) => updateField('cupoReferencial', e.target.value)}
                className="tabular-nums"
              />
              <FieldError message={errors.cupoReferencial} iconSize={12} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="coh-apertura" required className="mb-1">
                Fecha de apertura de cohorte
              </Label>
              <Input
                id="coh-apertura"
                type="date"
                value={form.fechaApertura}
                error={Boolean(errors.fechaApertura)}
                onChange={(e) => updateField('fechaApertura', e.target.value)}
                className="tabular-nums"
              />
              <FieldError message={errors.fechaApertura} iconSize={12} />
            </div>

            <div>
              <Label htmlFor="coh-estado" required className="mb-1">
                Estado de la cohorte
              </Label>
              <Select
                id="coh-estado"
                value={form.estado}
                onChange={(e) => updateField('estado', e.target.value)}
              >
                {ESTADOS_COHORTE.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="coh-obs" className="mb-1">
              Observaciones
            </Label>
            <Textarea
              id="coh-obs"
              rows={2}
              value={form.observaciones}
              onChange={(e) => updateField('observaciones', e.target.value)}
              placeholder="Notas sobre apertura, prosecución o cupo de la cohorte..."
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            {isEditing ? 'Guardar Cambios' : 'Habilitar Cohorte'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
