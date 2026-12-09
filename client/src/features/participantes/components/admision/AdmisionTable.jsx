import { Eye, Pencil, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { ProgressBar } from '../../../../components/ui/ProgressBar'
import { cn } from '../../../../utils/cn'
import { getApellidosYNombres } from '../../utils/participantesSelectors'
import {
  EstadoAdmisionBadge,
  OrigenTituloBadge,
} from '../shared/ParticipanteBadges'

export function AdmisionTable({
  items,
  selectedIds = [],
  headerCheckboxRef,
  allVisibleSelected = false,
  onToggleSelectAll,
  onToggleSelectRow,
  hasActiveFilters,
  onResetFilters,
  onView,
  onEdit,
}) {
  return (
    <section
      aria-label="Listado de admisión e ingreso"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            No se encontraron postulaciones con los filtros aplicados.
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Ajusta los criterios o registra un nuevo aspirante.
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
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1220px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <th
                  scope="col"
                  className="w-10 px-3 py-2.5 text-center whitespace-nowrap"
                >
                  <input
                    ref={headerCheckboxRef}
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={onToggleSelectAll}
                    aria-label="Seleccionar o deseleccionar todos los aspirantes visibles"
                    className="h-3.5 w-3.5 cursor-pointer rounded border-edge-strong accent-accent"
                  />
                </th>
                <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                  Cédula
                </th>
                <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                  Participante
                </th>
                <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                  Programa
                </th>
                <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                  Cohorte
                </th>
                <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                  Procedencia
                </th>
                <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                  Recaudos
                </th>
                <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                  Entrevista
                </th>
                <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                  Estado
                </th>
                <th
                  scope="col"
                  className="px-3.5 py-2.5 text-right whitespace-nowrap"
                >
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {items.map((item) => {
                const rec = item._recaudos
                const recPct =
                  rec.total > 0
                    ? Math.round((rec.completed / rec.total) * 100)
                    : 0
                const displayName = getApellidosYNombres(item)
                const faltantes = rec.total - rec.completed
                const isRowSelected = selectedIds.includes(item.id)

                return (
                  <tr
                    key={item.id}
                    className={cn(
                      'transition-colors duration-100',
                      isRowSelected
                        ? 'bg-accent-subtle/35 hover:bg-accent-subtle/50'
                        : 'hover:bg-surface-subtle/50',
                    )}
                  >
                    <td className="w-10 px-3 py-3 text-center align-top whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={isRowSelected}
                        onChange={() => onToggleSelectRow(item.id)}
                        aria-label={`Seleccionar a ${displayName}`}
                        className="mt-0.5 h-3.5 w-3.5 cursor-pointer rounded border-edge-strong accent-accent"
                      />
                    </td>

                    <td className="px-3.5 py-3 align-top font-mono text-[13px] font-medium whitespace-nowrap text-ink tabular-nums">
                      {item.cedula}
                    </td>

                    <td className="px-3.5 py-3 align-top">
                      <p className="font-medium whitespace-nowrap text-ink">
                        {displayName}
                      </p>
                      <p className="mt-0.5 font-mono text-xs whitespace-nowrap text-ink-muted tabular-nums">
                        {item.expediente}
                      </p>
                    </td>

                    <td className="min-w-[200px] px-3.5 py-3 align-top">
                      <p className="font-medium text-ink">{item.programa}</p>
                    </td>

                    <td className="px-3.5 py-3 align-top font-mono text-xs font-medium whitespace-nowrap text-ink tabular-nums">
                      {item.cohorte}
                    </td>

                    <td className="min-w-[190px] px-3.5 py-3 align-top">
                      <OrigenTituloBadge origen={item.origenTitulo} />
                      <p className="mt-1 text-xs text-ink-secondary">
                        {item.tituloPregrado || '—'}
                      </p>
                      <p className="text-[11px] text-ink-muted">
                        {item.universidadOrigen || '—'}
                      </p>
                    </td>

                    <td className="px-3.5 py-3 align-top whitespace-nowrap">
                      <div className="w-32">
                        <div className="flex items-baseline justify-between gap-2 text-xs tabular-nums">
                          <span className="font-semibold text-ink">
                            {rec.completed} / {rec.total}
                          </span>
                          <span
                            className={cn(
                              'text-[11px] font-medium',
                              rec.isComplete ? 'text-success' : 'text-warning',
                            )}
                          >
                            {rec.isComplete
                              ? 'Completo'
                              : faltantes === 1
                                ? 'Falta 1'
                                : `Faltan ${faltantes}`}
                          </span>
                        </div>
                        <ProgressBar
                          value={recPct}
                          barClassName={
                            rec.isComplete ? 'bg-success' : 'bg-warning'
                          }
                          className="mt-1.5"
                        />
                      </div>
                    </td>

                    <td className="px-3.5 py-3 align-top text-xs whitespace-nowrap tabular-nums">
                      <p className="font-mono font-medium text-ink">
                        {item.admision.fechaEntrevista ?? 'Por programar'}
                      </p>
                      <p className="mt-0.5 text-ink-secondary">
                        {item.admision.puntajeBaremo !== null
                          ? `Baremo: ${item.admision.puntajeBaremo} pts`
                          : 'Baremo pendiente'}
                      </p>
                    </td>

                    <td className="px-3.5 py-3 align-top whitespace-nowrap">
                      <EstadoAdmisionBadge estado={item.admision.estado} />
                    </td>

                    <td className="px-3.5 py-2.5 text-right align-top whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onView(item.id)}
                          aria-label={`Ver expediente de admisión de ${displayName}`}
                          className="h-8 px-2 text-xs"
                        >
                          <Eye
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Ver</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit(item)}
                          aria-label={`Editar registro de admisión de ${displayName}`}
                          className="h-8 px-2 text-xs"
                        >
                          <Pencil
                            size={13}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Editar</span>
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
