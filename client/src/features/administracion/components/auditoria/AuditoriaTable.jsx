import { Eye, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { cn } from '../../../../utils/cn'

export function AuditoriaTable({
  items,
  hasActiveFilters,
  onResetFilters,
  onView,
}) {
  if (items.length === 0) {
    return (
      <Card className="p-10 text-center">
        <p className="text-sm font-medium text-ink">
          No se encontraron eventos de auditoría con los filtros aplicados.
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
              <th className="px-4 py-3 whitespace-nowrap">Fecha y Hora</th>
              <th className="px-4 py-3 whitespace-nowrap">Usuario</th>
              <th className="px-4 py-3 whitespace-nowrap">Módulo</th>
              <th className="px-4 py-3 whitespace-nowrap">Acción</th>
              <th className="px-4 py-3">Detalle</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {items.map((evento) => {
              const isAlert =
                evento.resultado === 'Denegado' ||
                evento.resultado === 'Advertencia'
              return (
                <tr
                  key={evento.id}
                  className="transition-colors hover:bg-surface-subtle/50"
                >
                  <td className="px-4 py-3.5 align-top font-mono text-xs text-ink whitespace-nowrap tabular-nums">
                    {evento.fechaHora}
                  </td>

                  <td className="px-4 py-3.5 align-top font-mono text-xs font-semibold text-ink whitespace-nowrap">
                    @{evento.usuario}
                  </td>

                  <td className="px-4 py-3.5 align-top text-ink whitespace-nowrap">
                    {evento.modulo}
                  </td>

                  <td className="px-4 py-3.5 align-top whitespace-nowrap">
                    <span className="text-ink">{evento.accion}</span>
                    {isAlert && (
                      <span
                        className={cn(
                          'ml-2 text-xs font-medium',
                          evento.resultado === 'Denegado'
                            ? 'text-danger'
                            : 'text-warning',
                        )}
                      >
                        ({evento.resultado})
                      </span>
                    )}
                  </td>

                  <td className="max-w-md px-4 py-3.5 align-top">
                    <p className="font-medium text-ink">{evento.entidad}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-ink-secondary">
                      {evento.detalle}
                    </p>
                  </td>

                  <td className="px-4 py-3.5 text-right align-top whitespace-nowrap">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onView(evento.id)}
                      title="Ver detalle del evento"
                      aria-label={`Ver detalle del evento ${evento.id}`}
                    >
                      <Eye size={15} strokeWidth={1.75} aria-hidden="true" />
                    </Button>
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
