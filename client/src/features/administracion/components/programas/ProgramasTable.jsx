import { Eye, Pencil, Power, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import {
  EstadoActivoBadge,
  NivelProgramaBadge,
} from '../shared/AdministracionBadges'

export function ProgramasTable({
  items,
  hasActiveFilters,
  onResetFilters,
  onView,
  onEdit,
  onToggleEstado,
}) {
  if (items.length === 0) {
    return (
      <Card className="p-10 text-center">
        <p className="text-sm font-medium text-ink">
          No se encontraron programas con los criterios seleccionados.
        </p>
        {hasActiveFilters && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onResetFilters}
            className="mt-3"
          >
            <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Restablecer filtros</span>
          </Button>
        )}
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden">
      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <th className="px-4 py-3 whitespace-nowrap">Código</th>
              <th className="px-4 py-3">Nombre del Programa</th>
              <th className="px-4 py-3 whitespace-nowrap">Nivel</th>
              <th className="px-4 py-3 whitespace-nowrap">
                Duración y Créditos
              </th>
              <th className="px-4 py-3 whitespace-nowrap">Estado</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {items.map((programa) => (
              <tr
                key={programa.id}
                className="transition-colors hover:bg-surface-subtle/50"
              >
                <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                  <span className="font-mono text-xs font-semibold text-ink">
                    {programa.codigo}
                  </span>
                </td>

                <td className="px-4 py-3.5 align-middle">
                  <p className="font-medium text-ink">{programa.nombre}</p>
                </td>

                <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                  <NivelProgramaBadge nivel={programa.nivel} />
                </td>

                <td className="px-4 py-3.5 align-middle whitespace-nowrap tabular-nums">
                  <span className="text-ink">
                    {programa.permanenciaMaxAnios} años · {programa.ucMinimas}{' '}
                    créditos
                  </span>
                </td>

                <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                  <EstadoActivoBadge activo={programa.estado === 'Activo'} />
                </td>

                <td className="px-4 py-3.5 text-right align-middle whitespace-nowrap">
                  <div className="inline-flex items-center justify-end gap-1 whitespace-nowrap">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onView(programa.id)}
                      title="Ver detalles del programa"
                      aria-label={`Ver detalles de ${programa.nombre}`}
                    >
                      <Eye size={15} strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(programa)}
                      title="Editar programa"
                      aria-label={`Editar ${programa.nombre}`}
                    >
                      <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onToggleEstado(programa.id)}
                      title={
                        programa.estado === 'Activo'
                          ? 'Desactivar programa'
                          : 'Activar programa'
                      }
                      aria-label={
                        programa.estado === 'Activo'
                          ? `Desactivar ${programa.nombre}`
                          : `Activar ${programa.nombre}`
                      }
                    >
                      <Power size={15} strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
