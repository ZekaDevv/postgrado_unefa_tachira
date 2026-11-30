import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import { PERIODOS_ACADEMICOS } from '../../constants/participantesConstants'
import {
  EMPTY_NEW_ASIGNATURA,
  ESTADOS_ASIGNATURA,
  validateNewAsignatura,
} from '../../utils/trayectoriaFormHelpers'

export function TrayectoriaAsignaturasEditor({
  asignaturas,
  onAddAsignatura,
  onRemoveAsignatura,
}) {
  const [showAddAsig, setShowAddAsig] = useState(false)
  const [newAsig, setNewAsig] = useState(EMPTY_NEW_ASIGNATURA)
  const [asigError, setAsigError] = useState('')

  const handleAdd = () => {
    const { error, record } = validateNewAsignatura(newAsig)
    if (error) {
      setAsigError(error)
      return
    }
    onAddAsignatura(record)
    setNewAsig(EMPTY_NEW_ASIGNATURA)
    setAsigError('')
    setShowAddAsig(false)
  }

  return (
    <fieldset className="space-y-3 border-t border-edge pt-4">
      <div className="flex items-center justify-between gap-2">
        <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          Unidades Curriculares ({asignaturas.length})
        </legend>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowAddAsig((prev) => !prev)}
        >
          <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>{showAddAsig ? 'Cancelar' : 'Agregar unidad'}</span>
        </Button>
      </div>

      {showAddAsig && (
        <div className="space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3.5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <Label htmlFor="new-asig-cod" className="mb-1 text-xs">
                Código
              </Label>
              <Input
                id="new-asig-cod"
                value={newAsig.codigo}
                onChange={(e) =>
                  setNewAsig((prev) => ({ ...prev, codigo: e.target.value }))
                }
                placeholder="Ej. MCJ-301"
                className="font-mono"
              />
            </div>
            <div className="sm:col-span-6">
              <Label htmlFor="new-asig-nom" className="mb-1 text-xs">
                Nombre
              </Label>
              <Input
                id="new-asig-nom"
                value={newAsig.nombre}
                onChange={(e) =>
                  setNewAsig((prev) => ({ ...prev, nombre: e.target.value }))
                }
                placeholder="Nombre de la unidad curricular"
              />
            </div>
            <div className="sm:col-span-3">
              <Label htmlFor="new-asig-est" className="mb-1 text-xs">
                Estado
              </Label>
              <Select
                id="new-asig-est"
                value={newAsig.estado}
                onChange={(e) =>
                  setNewAsig((prev) => ({ ...prev, estado: e.target.value }))
                }
              >
                {ESTADOS_ASIGNATURA.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            <div>
              <Label htmlFor="new-asig-uc" className="mb-1 text-xs">
                UC
              </Label>
              <Input
                id="new-asig-uc"
                type="number"
                min={1}
                max={8}
                value={newAsig.uc}
                onChange={(e) =>
                  setNewAsig((prev) => ({ ...prev, uc: e.target.value }))
                }
                className="tabular-nums"
              />
            </div>
            <div>
              <Label htmlFor="new-asig-per" className="mb-1 text-xs">
                Período
              </Label>
              <Select
                id="new-asig-per"
                value={newAsig.periodo}
                onChange={(e) =>
                  setNewAsig((prev) => ({ ...prev, periodo: e.target.value }))
                }
              >
                {PERIODOS_ACADEMICOS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="new-asig-nota" className="mb-1 text-xs">
                Nota (0–20)
              </Label>
              <Input
                id="new-asig-nota"
                type="number"
                min={0}
                max={20}
                placeholder="—"
                value={newAsig.calificacion}
                onChange={(e) =>
                  setNewAsig((prev) => ({
                    ...prev,
                    calificacion: e.target.value,
                  }))
                }
                className="tabular-nums"
              />
            </div>
            <div>
              <Label htmlFor="new-asig-int" className="mb-1 text-xs">
                Intento
              </Label>
              <Select
                id="new-asig-int"
                value={newAsig.intento}
                onChange={(e) =>
                  setNewAsig((prev) => ({
                    ...prev,
                    intento: Number(e.target.value),
                  }))
                }
              >
                <option value={1}>1.º intento</option>
                <option value={2}>2.º (Repitencia)</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="new-asig-ina" className="mb-1 text-xs">
                Inasist. (%)
              </Label>
              <Input
                id="new-asig-ina"
                type="number"
                min={0}
                max={100}
                value={newAsig.inasistenciaPct}
                onChange={(e) =>
                  setNewAsig((prev) => ({
                    ...prev,
                    inasistenciaPct: e.target.value,
                  }))
                }
                className="tabular-nums"
              />
            </div>
          </div>

          <FieldError message={asigError} className="mt-0" />

          <div className="flex justify-end">
            <Button variant="accent" size="sm" onClick={handleAdd}>
              Añadir al historial
            </Button>
          </div>
        </div>
      )}

      {asignaturas.length > 0 && (
        <ul className="divide-y divide-edge rounded-[var(--radius-lg)] border border-edge">
          {asignaturas.map((asig, idx) => (
            <li
              key={`${asig.codigo}-${asig.periodo}-${idx}`}
              className="flex items-center justify-between gap-3 px-3.5 py-2 text-xs"
            >
              <div className="min-w-0">
                <span className="font-mono font-semibold text-ink">
                  {asig.codigo}
                </span>
                <span className="mx-1.5 text-ink-muted">·</span>
                <span className="text-ink">{asig.nombre}</span>
                <span className="ml-2 text-ink-muted tabular-nums">
                  ({asig.uc} UC · {asig.periodo} · {asig.estado}
                  {asig.calificacion !== null
                    ? ` · ${asig.calificacion} pts`
                    : ''}
                  )
                </span>
              </div>
              <button
                type="button"
                onClick={() => onRemoveAsignatura(idx)}
                aria-label={`Eliminar ${asig.nombre}`}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:bg-danger-bg hover:text-danger"
              >
                <Trash2 size={14} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  )
}
