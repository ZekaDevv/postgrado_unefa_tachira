import { useId, useRef, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { ROLES_SISTEMA } from '../../constants/administracionConstants'
import {
  buildUsuarioFormState,
  buildUsuarioPayload,
  validateUsuarioForm,
} from '../../utils/administracionFormHelpers'

export function UsuarioFormModal({
  usuario,
  existingUsuarios,
  programas,
  onClose,
  onSave,
}) {
  const titleId = useId()
  const closeRef = useRef(null)
  const isEditing = Boolean(usuario)
  const defaultPrograma = programas[0]?.codigo ?? 'DIE'

  const [form, setForm] = useState(() =>
    buildUsuarioFormState(usuario, defaultPrograma),
  )
  const [errors, setErrors] = useState({})

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateUsuarioForm(
      form,
      existingUsuarios,
      usuario?.id ?? null,
    )
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onSave(buildUsuarioPayload(form))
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
        <h2
          id={titleId}
          className="font-serif text-xl font-semibold tracking-tight text-ink"
        >
          {isEditing ? 'Editar Usuario' : 'Nuevo Usuario'}
        </h2>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cerrar formulario de usuario"
        />
      </Modal.Header>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex min-h-0 flex-1 flex-col"
      >
        <Modal.Body className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="usr-nombres" required>
                Nombres
              </Label>
              <Input
                id="usr-nombres"
                value={form.nombres}
                onChange={(e) => handleChange('nombres', e.target.value)}
                placeholder="Nombres completos"
                error={Boolean(errors.nombres)}
              />
              <FieldError message={errors.nombres} />
            </div>

            <div>
              <Label htmlFor="usr-apellidos" required>
                Apellidos
              </Label>
              <Input
                id="usr-apellidos"
                value={form.apellidos}
                onChange={(e) => handleChange('apellidos', e.target.value)}
                placeholder="Apellidos completos"
                error={Boolean(errors.apellidos)}
              />
              <FieldError message={errors.apellidos} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="usr-cedula" required>
                Cédula de identidad
              </Label>
              <div className="flex gap-2">
                <Select
                  aria-label="Nacionalidad de cédula"
                  value={form.nacionalidad}
                  onChange={(e) => handleChange('nacionalidad', e.target.value)}
                  className="w-20 shrink-0"
                >
                  <option value="V-">V-</option>
                  <option value="E-">E-</option>
                </Select>
                <Input
                  id="usr-cedula"
                  inputMode="numeric"
                  value={form.cedulaNumero}
                  onChange={(e) =>
                    handleChange(
                      'cedulaNumero',
                      e.target.value.replace(/\D/g, '').slice(0, 9),
                    )
                  }
                  placeholder="14500320"
                  error={Boolean(errors.cedulaNumero)}
                  className="font-mono tabular-nums"
                />
              </div>
              <FieldError message={errors.cedulaNumero} />
            </div>

            <div>
              <Label htmlFor="usr-username" required>
                Nombre de usuario
              </Label>
              <Input
                id="usr-username"
                value={form.usuario}
                onChange={(e) => handleChange('usuario', e.target.value)}
                placeholder="nombre.apellido"
                error={Boolean(errors.usuario)}
                disabled={usuario?.usuario === 'sistema'}
                className="font-mono lowercase"
              />
              <FieldError message={errors.usuario} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="usr-cargo" required>
                Cargo institucional
              </Label>
              <Input
                id="usr-cargo"
                value={form.cargo}
                onChange={(e) => handleChange('cargo', e.target.value)}
                placeholder="Cargo institucional"
                error={Boolean(errors.cargo)}
              />
              <FieldError message={errors.cargo} />
            </div>

            <div>
              <Label htmlFor="usr-correo" required>
                Correo institucional
              </Label>
              <Input
                id="usr-correo"
                type="email"
                value={form.correo}
                onChange={(e) => handleChange('correo', e.target.value)}
                placeholder="usuario.tachira@unefa.edu.ve"
                error={Boolean(errors.correo)}
              />
              <FieldError message={errors.correo} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="usr-rol" required>
                Rol de acceso
              </Label>
              <Select
                id="usr-rol"
                value={form.rol}
                onChange={(e) => handleChange('rol', e.target.value)}
                disabled={usuario?.usuario === 'sistema'}
              >
                {ROLES_SISTEMA.map((rol) => (
                  <option key={rol.id} value={rol.id}>
                    {rol.label}
                  </option>
                ))}
              </Select>
            </div>

            {form.rol === 'COORDINADOR_PROGRAMA' ? (
              <div>
                <Label htmlFor="usr-programa" required>
                  Programa asignado
                </Label>
                <Select
                  id="usr-programa"
                  value={form.programaAsignado}
                  onChange={(e) =>
                    handleChange('programaAsignado', e.target.value)
                  }
                >
                  {programas.map((prg) => (
                    <option key={prg.id} value={prg.codigo}>
                      {prg.codigo} — {prg.nombre}
                    </option>
                  ))}
                </Select>
              </div>
            ) : (
              <div>
                <Label htmlFor="usr-alcance">Alcance operativo</Label>
                <Input
                  id="usr-alcance"
                  value="Todos los programas"
                  disabled
                  readOnly
                />
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="usr-password">
              {isEditing
                ? 'Restablecer contraseña (opcional)'
                : 'Contraseña inicial (opcional)'}
            </Label>
            <Input
              id="usr-password"
              type="password"
              autoComplete="new-password"
              value={form.contrasena}
              onChange={(e) => handleChange('contrasena', e.target.value)}
              placeholder="Mínimo 6 caracteres"
              error={Boolean(errors.contrasena)}
            />
            <FieldError message={errors.contrasena} />
          </div>

          {usuario?.usuario !== 'sistema' && (
            <label className="flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3.5 py-2.5 text-sm text-ink">
              <input
                type="checkbox"
                checked={form.activo}
                onChange={(e) => handleChange('activo', e.target.checked)}
                className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
              />
              <span>Cuenta activa con acceso habilitado al sistema</span>
            </label>
          )}
        </Modal.Body>

        <Modal.Footer className="gap-2">
          <Button variant="secondary" size="md" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" size="md" type="submit">
            {isEditing ? 'Guardar Cambios' : 'Registrar Usuario'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
