import { useId, useMemo, useRef, useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { CARGOS_COMITE_ART56 } from '../../constants/personalAcademicoConstants'
import {
  getApellidosYNombres,
  getProgramaNivel,
  isGradoAptoParaPrograma,
} from '../../utils/personalAcademicoSelectors'

function GestionComiteContent({
  programa,
  comiteActual,
  personal,
  onClose,
  onSave,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  const [slots, setSlots] = useState(() => ({
    coordinadorId: comiteActual?.coordinadorId ?? '',
    principal1Id: comiteActual?.principal1Id ?? '',
    principal2Id: comiteActual?.principal2Id ?? '',
  }))
  const [error, setError] = useState('')

  const nivelPrograma = getProgramaNivel(programa)

  const candidatosAptos = useMemo(() => {
    return personal
      .filter(
        (person) =>
          person.disponible &&
          isGradoAptoParaPrograma(person.gradoAcademico, programa),
      )
      .sort((a, b) =>
        getApellidosYNombres(a).localeCompare(getApellidosYNombres(b), 'es'),
      )
  }, [personal, programa])

  const handleChangeSlot = (slotKey, value) => {
    setSlots((prev) => ({ ...prev, [slotKey]: value }))
    if (error) setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const selected = [
      slots.coordinadorId,
      slots.principal1Id,
      slots.principal2Id,
    ].filter(Boolean)

    if (new Set(selected).size !== selected.length) {
      setError(
        'Un mismo docente no puede ocupar más de un cargo dentro del mismo Comité Académico.',
      )
      return
    }

    onSave(programa, slots)
    onClose()
  }

  return (
    <>
      <Modal.Header className="py-4">
        <div className="min-w-0">
          <span className="block text-xs font-medium tracking-wide text-ink-muted uppercase">
            Artículo 56 y 57 · Consejo de Núcleo
          </span>
          <h2
            id={titleId}
            className="mt-1 font-serif text-lg font-semibold tracking-tight text-ink"
          >
            {programa}
          </h2>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar"
          className="h-8 w-8"
        />
      </Modal.Header>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col">
        <Modal.Body className="space-y-4 py-4 text-sm">
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3.5 py-2.5 text-xs text-ink-secondary">
            Elegibles: docentes activos con grado académico igual o superior a{' '}
            <strong className="font-medium text-ink">{nivelPrograma}</strong> (
            {candidatosAptos.length} disponibles).
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg px-3 py-2 text-xs text-danger"
            >
              <AlertCircle
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-3.5">
            {CARGOS_COMITE_ART56.map((cargo) => {
              const selectId = `comite-${cargo.key}`
              const currentValue = slots[cargo.key]
              const usedInOtherSlots = new Set(
                CARGOS_COMITE_ART56.filter((c) => c.key !== cargo.key)
                  .map((c) => slots[c.key])
                  .filter(Boolean),
              )

              return (
                <div key={cargo.key}>
                  <Label htmlFor={selectId} className="mb-1">
                    {cargo.label}
                  </Label>
                  <Select
                    id={selectId}
                    value={currentValue}
                    onChange={(e) =>
                      handleChangeSlot(cargo.key, e.target.value)
                    }
                  >
                    <option value="">Por designar</option>
                    {candidatosAptos.map((docente) => {
                      const disabled = usedInOtherSlots.has(docente.id)
                      return (
                        <option
                          key={docente.id}
                          value={docente.id}
                          disabled={disabled}
                        >
                          {docente.cedula} — {getApellidosYNombres(docente)} (
                          {docente.gradoAcademico})
                        </option>
                      )
                    })}
                  </Select>
                </div>
              )
            })}
          </div>
        </Modal.Body>

        <Modal.Footer className="bg-surface-subtle/50">
          <Button type="button" variant="secondary" size="sm" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Guardar Comité
          </Button>
        </Modal.Footer>
      </form>
    </>
  )
}

export function GestionComiteModal({
  programa,
  comiteActual,
  personal,
  onClose,
  onSave,
}) {
  return (
    <Modal
      isOpen={Boolean(programa)}
      onClose={onClose}
      ariaLabel={programa ? `Gestionar comité de ${programa}` : undefined}
      size="xl"
    >
      {programa && (
        <GestionComiteContent
          key={programa}
          programa={programa}
          comiteActual={comiteActual}
          personal={personal}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </Modal>
  )
}
