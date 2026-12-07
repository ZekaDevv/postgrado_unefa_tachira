import { Eye, Pencil, Power, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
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
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-edge bg-surface-subtle/60 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <th className="px-4 py-3">Usuario y Cédula</th>
              <th className="px-4 py-3">Cargo Institucional</th>
              <th className="px-4 py-3">Rol y Alcance</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Último Acceso</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {items.map((usuario) => {
              const nombre = getNombreCompleto(usuario)
              return (
                <tr
                  key={usuario.id}
                  className="transition-colors hover:bg-surface-subtle/40"
                >
                  <td className="px-4 py-3.5 align-top">
                    <div className="flex items-start gap-2.5">
                      <PersonAvatar
                        src={usuario.fotoUrl}
                        name={nombre}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-ink">{nombre}</p>
                        <p className="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
                          @{usuario.usuario} · {usuario.cedula}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 align-top">
                    <p className="text-ink">{usuario.cargo}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {usuario.correo}
                    </p>
                  </td>

                  <td className="px-4 py-3.5 align-top">
                    <RolUsuarioBadge rol={usuario.rol} />
                    <p className="mt-1 text-xs text-ink-muted">
                      Alcance: {usuario.programaAsignado}
                    </p>
                  </td>

                  <td className="px-4 py-3.5 align-top">
                    <EstadoActivoBadge activo={usuario.activo} />
                  </td>

                  <td className="px-4 py-3.5 align-top font-mono text-xs text-ink-secondary tabular-nums">
                    {usuario.ultimoAcceso}
                  </td>

                  <td className="px-4 py-3.5 text-right align-top">
                    <div className="inline-flex items-center justify-end gap-1">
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
