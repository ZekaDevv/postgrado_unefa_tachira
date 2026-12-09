import { useState } from 'react'
import { Check, RotateCcw, Save } from 'lucide-react'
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
  onSaveMatriz,
  onResetMatriz,
}) {
  const [selectedRolId, setSelectedRolId] = useState(ROLES_SISTEMA[0].id)
  const [draftMatriz, setDraftMatriz] = useState(matrizPermisos)
  const [isDirty, setIsDirty] = useState(false)
  const [savedNotice, setSavedNotice] = useState('')

  const activeMatriz = isDirty ? draftMatriz : matrizPermisos
  const selectedRolMeta =
    ROLES_SISTEMA.find((r) => r.id === selectedRolId) ?? ROLES_SISTEMA[0]
  const currentEntry = activeMatriz.find(
    (entry) => entry.rolId === selectedRolId,
  )
  const isLockedAdmin = selectedRolId === 'ADMINISTRADOR'

  const handleToggleCell = (moduloId, accionId) => {
    if (isLockedAdmin) return
    setSavedNotice('')
    setDraftMatriz(() => {
      const base = isDirty ? draftMatriz : matrizPermisos
      return base.map((entry) => {
        if (entry.rolId !== selectedRolId) return entry
        const modPermisos = entry.permisos[moduloId] ?? {}
        return {
          ...entry,
          permisos: {
            ...entry.permisos,
            [moduloId]: {
              ...modPermisos,
              [accionId]: !modPermisos[accionId],
            },
          },
        }
      })
    })
    setIsDirty(true)
  }

  const handleSave = () => {
    if (!isDirty) return
    onSaveMatriz(draftMatriz, selectedRolMeta.label)
    setIsDirty(false)
    setSavedNotice('Cambios guardados correctamente.')
  }

  const handleReset = () => {
    onResetMatriz()
    setIsDirty(false)
    setSavedNotice('Permisos restablecidos a la configuración institucional.')
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <Card className="p-3 lg:col-span-4">
        <div className="mb-2.5 flex items-center justify-between px-1">
          <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Roles del Sistema
          </p>
        </div>

        <div className="space-y-1">
          {ROLES_SISTEMA.map((rol) => {
            const isSelected = rol.id === selectedRolId
            return (
              <button
                key={rol.id}
                type="button"
                onClick={() => {
                  setSelectedRolId(rol.id)
                  setSavedNotice('')
                }}
                className={cn(
                  'w-full cursor-pointer rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                  isSelected
                    ? 'border-brand bg-brand/5 font-semibold text-ink'
                    : 'border-transparent font-medium text-ink-secondary hover:border-edge hover:bg-surface-subtle/60 hover:text-ink',
                )}
              >
                {rol.label}
              </button>
            )
          })}
        </div>
      </Card>

      <Card className="overflow-hidden lg:col-span-8">
        <div className="flex flex-col gap-3 border-b border-edge bg-surface-subtle/50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
            {selectedRolMeta.label}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleReset}
              className="whitespace-nowrap"
            >
              <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Restablecer</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSave}
              disabled={!isDirty}
              className="whitespace-nowrap"
            >
              <Save size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Guardar Cambios</span>
            </Button>
          </div>
        </div>

        {savedNotice && (
          <div
            role="status"
            className="flex items-center gap-2 border-b border-edge bg-surface-subtle/40 px-4 py-2 text-xs font-medium text-ink"
          >
            <Check size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{savedNotice}</span>
          </div>
        )}

        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <th className="px-4 py-3">Módulo del Sistema</th>
                {ACCIONES_PERMISO.map((accion) => (
                  <th
                    key={accion.id}
                    className="px-3 py-3 text-center whitespace-nowrap"
                  >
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
                    className="transition-colors hover:bg-surface-subtle/50"
                  >
                    <td className="px-4 py-3 font-medium text-ink whitespace-nowrap">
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
                              handleToggleCell(modulo.id, accion.id)
                            }
                            aria-label={`${accion.label} en ${modulo.label} para ${selectedRolMeta.label}`}
                            className="h-4 w-4 cursor-pointer rounded-[var(--radius-xs)] border-edge-strong accent-brand disabled:cursor-not-allowed disabled:opacity-50"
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
