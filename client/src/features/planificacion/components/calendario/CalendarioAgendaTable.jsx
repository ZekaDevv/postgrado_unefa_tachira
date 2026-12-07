import { Eye, MapPin, Pencil, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import {
  CategoriaActividadBadge,
  EstadoActividadBadge,
} from '../shared/PlanificacionBadges'

export function CalendarioAgendaTable({
  actividades,
  hasActiveFilters,
  onResetFilters,
  onView,
  onEdit,
}) {
  if (actividades.length === 0) {
    return (
      <section
        aria-label="Listado de actividades del calendario maestro"
        className="rounded-[var(--radius-lg)] border border-edge bg-surface px-6 py-12 text-center shadow-xs"
      >
        <p className="text-sm font-medium text-ink">
          No se encontraron actividades con los filtros aplicados.
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          Ajusta los criterios o programa una nueva actividad institucional.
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
      aria-label="Listado de actividades del calendario maestro"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] border-collapse text-left text-sm">
          <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            <tr>
              <th scope="col" className="px-4 py-3">
                Fecha / Código
              </th>
              <th scope="col" className="px-4 py-3">
                Actividad y Programa
              </th>
              <th scope="col" className="px-4 py-3">
                Categoría
              </th>
              <th scope="col" className="px-4 py-3">
                Responsable y Lugar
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
            {actividades.map((item) => {
              const hasRange = item.fechaFin && item.fechaFin !== item.fechaInicio
              return (
                <tr
                  key={item.id}
                  className="transition-colors duration-150 hover:bg-surface-subtle/60"
                >
                  <td className="px-4 py-3 align-top font-mono text-xs tabular-nums">
                    <p className="font-semibold text-ink">{item.fechaInicio}</p>
                    {hasRange && (
                      <p className="text-[11px] text-ink-muted">
                        hasta {item.fechaFin}
                      </p>
                    )}
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      {item.id}
                      {item.hora ? ` · ${item.hora}` : ''}
                    </p>
                  </td>

                  <td className="px-4 py-3 align-top">
                    <p className="max-w-[300px] font-medium text-ink">
                      {item.titulo}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                      {item.programa} · Período {item.periodo}
                    </p>
                  </td>

                  <td className="px-4 py-3 align-top">
                    <CategoriaActividadBadge categoria={item.categoria} />
                  </td>

                  <td className="px-4 py-3 align-top text-xs">
                    <div className="flex items-start gap-2.5">
                      <PersonAvatar
                        src={item.responsableFotoUrl}
                        name={item.responsable}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <p className="max-w-[210px] font-semibold text-ink">
                          {item.responsable}
                        </p>
                        {item.responsableCargo && (
                          <p className="max-w-[210px] truncate text-[11px] text-ink">
                            {item.responsableCargo}
                          </p>
                        )}
                        {item.lugar && (
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-ink">
                            <MapPin
                              size={12}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>{item.lugar}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3 align-top">
                    <EstadoActividadBadge estado={item._estadoEfectivo} />
                  </td>

                  <td className="px-4 py-3 text-right align-top">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onView(item.id)}
                        aria-label={`Ver detalle de ${item.titulo}`}
                        title="Ver detalle"
                      >
                        <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(item)}
                        aria-label={`Editar actividad ${item.titulo}`}
                        title="Editar actividad"
                      >
                        <Pencil
                          size={16}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
