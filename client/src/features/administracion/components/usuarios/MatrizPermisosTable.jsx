import { useState } from 'react'
import { RotateCcw, Shield } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { cn } from '../../../../utils/cn'
import {
  ACCIONES_PERMISO,
  MODULOS_PERMISOS,
  ROLES_SISTEMA,
} from '../../constants/administracionConstants'

export function MatrizPermisosTable({
  matrizPermisos,
  onTogglePermiso,
  onResetMatriz,
}) {
  const [selectedRolId, setSelectedRolId] = useState(ROLES_SISTEMA[0].id)

  const selectedRolMeta =
    ROLES_SISTEMA.find((r) => r.id === selectedRolId) ?? ROLES_SISTEMA[0]
  const currentEntry = matrizPermisos.find(
    (entry) => entry.rolId === selectedRolId,
  )
  const isLockedAdmin = selectedRolId === 'ADMINISTRADOR'

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <Card className="p-3 lg:col-span-4">
        <div className="mb-2.5 flex items-center justify-between px-1">
          <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Roles Institucionales
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetMatriz}
            title="Restablecer permisos por defecto"
          >
            <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Restablecer</span>
          </Button>
        </div>

        <div className="space-y-1.5">
          {ROLES_SISTEMA.map((rol) => {
            const isSelected = rol.id === selectedRolId
            return (
              <button
                key={rol.id}
                type="button"
                onClick={() => setSelectedRolId(rol.id)}
                className={cn(
                  'w-full cursor-pointer rounded-[var(--radius-md)] border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                  isSelected
                    ? 'border-brand/30 bg-brand/10 text-ink'
                    : 'border-transparent hover:border-edge hover:bg-surface-subtle/60 text-ink-secondary',
                )}
              >
                <div className="flex items-center gap-2">
                  <Shield
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={isSelected ? 'text-brand' : 'text-ink-muted'}
                  />
                  <span className="text-sm font-medium text-ink">
                    {rol.label}
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-muted">{rol.descripcion}</p>
              </button>
            )
          })}
        </div>
      </Card>

      <Card className="overflow-hidden lg:col-span-8">
        <div className="border-b border-edge bg-surface-subtle/40 px-4 py-3">
          <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
            Permisos · {selectedRolMeta.label}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {isLockedAdmin
              ? 'El rol Administrador mantiene acceso completo permanente para resguardo del sistema.'
              : 'Marca o desmarca las acciones permitidas en cada módulo. Cada cambio queda registrado en auditoría.'}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-edge bg-surface-subtle/60 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <th className="px-4 py-3">Módulo del Sistema</th>
                {ACCIONES_PERMISO.map((accion) => (
                  <th key={accion.id} className="px-3 py-3 text-center">
                    {accion.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {MODULOS_PERMISOS.map((modulo) => {
                const modPermisos = currentEntry?.permisos?.[modulo.id] ?? {}
                return (
                  <tr
                    key={modulo.id}
                    className="transition-colors hover:bg-surface-subtle/40"
                  >
                    <td className="px-4 py-3 font-medium text-ink">
                      {modulo.label}
                    </td>
                    {ACCIONES_PERMISO.map((accion) => {
                      const checked = Boolean(modPermisos[accion.id])
                      return (
                        <td key={accion.id} className="px-3 py-3 text-center">
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={isLockedAdmin}
                            onChange={() =>
                              onTogglePermiso(
                                selectedRolId,
                                modulo.id,
                                accion.id,
                              )
                            }
                            aria-label={`${accion.label} en ${modulo.label} para ${selectedRolMeta.label}`}
                            className="h-4 w-4 cursor-pointer rounded-[var(--radius-xs)] border-edge-strong accent-accent disabled:cursor-not-allowed disabled:opacity-60"
                          />
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
