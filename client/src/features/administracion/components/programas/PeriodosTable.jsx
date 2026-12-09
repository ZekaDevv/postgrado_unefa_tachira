import { Pencil } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { formatShortDate } from '../../utils/administracionNormalizer'
import { EstadoPeriodoBadge } from '../shared/AdministracionBadges'

export function PeriodosTable({ items, onEdit }) {
  if (items.length === 0) {
    return (
      <Card className="p-10 text-center">
        <p className="text-sm font-medium text-ink">
          No se encontraron períodos académicos con la búsqueda actual.
        </p>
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
              <th className="px-4 py-3">Período y Cohorte</th>
              <th className="px-4 py-3 whitespace-nowrap">Fechas Académicas</th>
              <th className="px-4 py-3 whitespace-nowrap">Calendario</th>
              <th className="px-4 py-3 whitespace-nowrap">Estado</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {items.map((periodo) => (
              <tr
                key={periodo.id}
                className="transition-colors hover:bg-surface-subtle/50"
              >
                <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                  <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                    {periodo.codigo}
                  </span>
                </td>

                <td className="px-4 py-3.5 align-middle">
                  <p className="font-medium text-ink">{periodo.nombre}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {periodo.cohorte}
                  </p>
                </td>

                <td className="px-4 py-3.5 align-middle whitespace-nowrap tabular-nums">
                  <span className="text-ink">
                    {formatShortDate(periodo.fechaInicio)} —{' '}
                    {formatShortDate(periodo.fechaFin)}
                  </span>
                </td>

                <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                  <span
                    className={
                      periodo.calendarioAprobado
                        ? 'text-xs font-medium text-ink'
                        : 'text-xs font-medium text-warning'
                    }
                  >
                    {periodo.calendarioAprobado
                      ? 'Aprobado'
                      : 'Pendiente de aprobación'}
                  </span>
                </td>

                <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                  <EstadoPeriodoBadge estado={periodo.estado} />
                </td>

                <td className="px-4 py-3.5 text-right align-middle whitespace-nowrap">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(periodo)}
                    title="Editar período"
                    aria-label={`Editar período ${periodo.codigo}`}
                  >
                    <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
