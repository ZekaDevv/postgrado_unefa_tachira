import { useId, useRef, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { ROLES_SISTEMA } from '../../constants/administracionConstants'

export function EstadoProcesoModal({ proceso, onClose, onSave }) {
  const titleId = useId()
  const closeRef = useRef(null)

  const [estados, setEstados] = useState(() => [...(proceso?.estados ?? [])])
  const [rolesAutorizados, setRolesAutorizados] = useState(() => [
    ...(proceso?.rolesAutorizados ?? []),
  ])
  const [nuevoEstado, setNuevoEstado] = useState('')
  const [error, setError] = useState('')

  const handleAddEstado = () => {
    const clean = nuevoEstado.trim()
    if (!clean) return
    if (estados.some((e) => e.toLowerCase() === clean.toLowerCase())) {
      setError('Ese estado ya existe en la lista.')
      return
    }
    setEstados((prev) => [...prev, clean])
    setNuevoEstado('')
    setError('')
  }

  const handleRemoveEstado = (estadoToRemove) => {
    if (estados.length <= 1) {
      setError('Debe mantenerse al menos un estado configurado.')
      return
    }
    setEstados((prev) => prev.filter((item) => item !== estadoToRemove))
    setError('')
  }

  const toggleRole = (rolId) => {
    setRolesAutorizados((prev) =>
      prev.includes(rolId)
        ? prev.filter((item) => item !== rolId)
        : [...prev, rolId],
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (estados.length === 0) {
      setError('Agrega al menos un estado válido para el proceso.')
      return
    }
    if (rolesAutorizados.length === 0) {
      setError('Selecciona al menos un rol autorizado para cambiar estados.')
      return
    }
    onSave({
      ...proceso,
      estados,
      rolesAutorizados,
    })
  }

  return (
    <Modal
      isOpen={Boolean(proceso)}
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
            Configurar Estados · {proceso?.proceso}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Administra los estados válidos y qué roles pueden actualizarlos.
          </p>
        </div>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cerrar configuración de estados"
        />
      </Modal.Header>

      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <Modal.Body className="space-y-4">
          <div>
            <Label htmlFor="nuevo-estado-input">Agregar nuevo estado</Label>
            <div className="mt-1.5 flex gap-2">
              <Input
                id="nuevo-estado-input"
                value={nuevoEstado}
                onChange={(e) => setNuevoEstado(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleAddEstado()
                  }
                }}
                placeholder="Ej. En Validación de Comité"
              />
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={handleAddEstado}
                className="shrink-0"
              >
                <Plus size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Agregar</span>
              </Button>
            </div>
            <FieldError message={error} />
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Estados activos ({estados.length})
            </p>
            <div className="flex flex-wrap gap-2">
              {estados.map((estado) => (
                <span
                  key={estado}
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-edge-strong bg-surface-subtle px-2.5 py-1 text-xs font-medium text-ink"
                >
                  <span>{estado}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveEstado(estado)}
                    aria-label={`Quitar estado ${estado}`}
                    className="cursor-pointer rounded-full p-0.5 text-ink-muted hover:bg-surface hover:text-danger"
                  >
                    <X size={12} strokeWidth={2} aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Roles autorizados para modificar estados
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ROLES_SISTEMA.map((rol) => (
                <label
                  key={rol.id}
                  className="flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3 py-2 text-sm text-ink transition-colors hover:bg-surface-subtle"
                >
                  <input
                    type="checkbox"
                    checked={rolesAutorizados.includes(rol.id)}
                    onChange={() => toggleRole(rol.id)}
                    className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
                  />
                  <span>{rol.label}</span>
                </label>
              ))}
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer className="gap-2">
          <Button variant="secondary" size="md" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" size="md" type="submit">
            Guardar Configuración
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
