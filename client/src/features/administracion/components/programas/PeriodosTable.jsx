import { CheckCircle2, Clock, Pencil } from 'lucide-react'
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
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-edge bg-surface-subtle/60 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <th className="px-4 py-3">Período y Cohorte</th>
              <th className="px-4 py-3">Fechas Académicas</th>
              <th className="px-4 py-3">Calendario</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {items.map((periodo) => (
              <tr
                key={periodo.id}
                className="transition-colors hover:bg-surface-subtle/40"
              >
                <td className="px-4 py-3.5 align-top">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex shrink-0 rounded-[var(--radius-sm)] border border-edge-strong bg-surface-subtle px-2 py-0.5 font-mono text-xs font-semibold text-ink tabular-nums">
                      {periodo.codigo}
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-ink">{periodo.nombre}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {periodo.cohorte}
                        {periodo.observaciones
                          ? ` · ${periodo.observaciones}`
                          : ''}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3.5 align-top tabular-nums">
                  <p className="font-medium text-ink">
                    {formatShortDate(periodo.fechaInicio)} —{' '}
                    {formatShortDate(periodo.fechaFin)}
                  </p>
                </td>

                <td className="px-4 py-3.5 align-top">
                  {periodo.calendarioAprobado ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
                      <CheckCircle2
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Aprobado</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-warning">
                      <Clock size={14} strokeWidth={1.75} aria-hidden="true" />
                      <span>Pendiente de aprobación</span>
                    </span>
                  )}
                </td>

                <td className="px-4 py-3.5 align-top">
                  <EstadoPeriodoBadge estado={periodo.estado} />
                </td>

                <td className="px-4 py-3.5 text-right align-top">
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
