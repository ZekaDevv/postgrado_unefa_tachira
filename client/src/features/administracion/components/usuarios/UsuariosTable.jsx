import { Eye, Pencil, Power, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { getNombreCompleto } from '../../../../utils/personFormatters'
import {
  EstadoActivoBadge,
  RolUsuarioBadge,
} from '../shared/AdministracionBadges'

export function UsuariosTable({
  items,
  hasActiveFilters,
  onResetFilters,
  onView,
  onEdit,
  onToggleActivo,
}) {
  if (items.length === 0) {
    return (
      <Card className="p-10 text-center">
        <p className="text-sm font-medium text-ink">
          No se encontraron usuarios con los criterios aplicados.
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
              <th className="px-4 py-3 whitespace-nowrap">Usuario</th>
              <th className="px-4 py-3 whitespace-nowrap">Nombre Completo</th>
              <th className="px-4 py-3 whitespace-nowrap">
                Correo Institucional
              </th>
              <th className="px-4 py-3 whitespace-nowrap">Rol</th>
              <th className="px-4 py-3 whitespace-nowrap">Estado</th>
              <th className="px-4 py-3 whitespace-nowrap">Último Acceso</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {items.map((usuario) => {
              const nombre = getNombreCompleto(usuario)
              return (
                <tr
                  key={usuario.id}
                  className="transition-colors hover:bg-surface-subtle/50"
                >
                  <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                    <span className="font-mono text-xs font-semibold text-ink">
                      @{usuario.usuario}
                    </span>
                  </td>

                  <td className="px-4 py-3.5 align-middle">
                    <p className="font-medium text-ink">{nombre}</p>
                  </td>

                  <td className="px-4 py-3.5 align-middle">
                    <span className="text-ink-secondary">{usuario.correo}</span>
                  </td>

                  <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                    <RolUsuarioBadge rol={usuario.rol} />
                  </td>

                  <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                    <EstadoActivoBadge activo={usuario.activo} />
                  </td>

                  <td className="px-4 py-3.5 align-middle font-mono text-xs text-ink-secondary whitespace-nowrap tabular-nums">
                    {usuario.ultimoAcceso}
                  </td>

                  <td className="px-4 py-3.5 text-right align-middle whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-1 whitespace-nowrap">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onView(usuario.id)}
                        title="Ver ficha de usuario"
                        aria-label={`Ver detalles de ${nombre}`}
                      >
                        <Eye size={15} strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(usuario)}
                        title="Editar usuario"
                        aria-label={`Editar cuenta de ${nombre}`}
                      >
                        <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onToggleActivo(usuario.id)}
                        disabled={usuario.usuario === 'sistema'}
                        title={
                          usuario.usuario === 'sistema'
                            ? 'La cuenta principal no puede desactivarse'
                            : usuario.activo
                              ? 'Desactivar cuenta'
                              : 'Reactivar cuenta'
                        }
                        aria-label={
                          usuario.activo
                            ? `Desactivar cuenta de ${nombre}`
                            : `Reactivar cuenta de ${nombre}`
                        }
                      >
                        <Power size={15} strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
