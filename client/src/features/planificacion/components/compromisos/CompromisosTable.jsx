import { Eye, FileCheck2, Pencil, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { EstadoCompromisoBadge } from '../shared/PlanificacionBadges'

export function CompromisosTable({
  compromisos,
  hasActiveFilters,
  onResetFilters,
  onView,
  onEdit,
}) {
  if (compromisos.length === 0) {
    return (
      <section
        aria-label="Listado de compromisos y acuerdos"
        className="rounded-[var(--radius-lg)] border border-edge bg-surface px-6 py-12 text-center shadow-xs"
      >
        <p className="text-sm font-medium text-ink">
          No se encontraron compromisos con los criterios aplicados.
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          Ajusta los filtros o registra un nuevo compromiso institucional.
        </p>
        {hasActiveFilters && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onResetFilters}
            className="mt-4"
          >
            <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Restablecer filtros</span>
          </Button>
        )}
      </section>
    )
  }

  return (
    <section
      aria-label="Listado de compromisos y acuerdos"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse text-left text-sm">
          <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            <tr>
              <th scope="col" className="px-4 py-3">
                Código / Origen
              </th>
              <th scope="col" className="px-4 py-3">
                Compromiso y Programa
              </th>
              <th scope="col" className="px-4 py-3">
                Responsable
              </th>
              <th scope="col" className="px-4 py-3">
                Fechas
              </th>
              <th scope="col" className="px-4 py-3">
                Estado
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {compromisos.map((item) => (
              <tr
                key={item.id}
                className="transition-colors duration-150 hover:bg-surface-subtle/60"
              >
                <td className="px-4 py-3 align-top text-xs">
                  <p className="font-mono font-semibold text-ink tabular-nums">
                    {item.id}
                  </p>
                  <p className="mt-0.5 text-ink-muted">{item.origen}</p>
                </td>

                <td className="px-4 py-3 align-top">
                  <p className="max-w-[300px] font-medium text-ink">
                    {item.titulo}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {item.programa}
                  </p>
                  {item.evidencia && (
                    <p className="mt-1 inline-flex max-w-[300px] items-center gap-1 truncate text-[11px] font-medium text-success">
                      <FileCheck2
                        size={12}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <span className="truncate">{item.evidencia}</span>
                    </p>
                  )}
                </td>

                <td className="px-4 py-3 align-top text-xs">
                  <div className="flex items-start gap-2.5">
                    <PersonAvatar
                      src={item.responsableFotoUrl}
                      name={item.responsable}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="max-w-[190px] font-semibold text-ink">
                        {item.responsable}
                      </p>
                      {item.responsableCargo && (
                        <p className="mt-0.5 max-w-[190px] truncate text-[11px] text-ink">
                          {item.responsableCargo}
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3 align-top font-mono text-xs tabular-nums">
                  <p className="font-medium text-ink">
                    Prev.: {item.fechaPrevista}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    {item.fechaCumplimiento
                      ? `Cump.: ${item.fechaCumplimiento}`
                      : 'Sin cierre'}
                  </p>
                </td>

                <td className="px-4 py-3 align-top">
                  <EstadoCompromisoBadge estado={item._estadoEfectivo} />
                </td>

                <td className="px-4 py-3 text-right align-top">
                  <div className="inline-flex items-center justify-end gap-1.5">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onView(item.id)}
                      aria-label={`Ver seguimiento de ${item.titulo}`}
                      title="Ver seguimiento y evidencia"
                    >
                      <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(item)}
                      aria-label={`Editar compromiso ${item.titulo}`}
                      title="Editar compromiso"
                    >
                      <Pencil size={16} strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
