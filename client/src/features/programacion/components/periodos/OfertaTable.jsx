import { Ban, Eye, Pencil, Plus, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { cn } from '../../../../utils/cn'
import { formatHorarioLine } from '../../utils/programacionSelectors'

function AlertaInlineLines({ alertas }) {
  if (!alertas.length) return null
  return (
    <div className="mt-1 space-y-0.5">
      {alertas.map((alerta) => (
        <p
          key={alerta.code}
          title={alerta.detail}
          className={cn(
            'text-xs font-medium',
            alerta.severity === 'danger' ? 'text-danger' : 'text-warning',
          )}
        >
          {alerta.label}
        </p>
      ))}
    </div>
  )
}

export function OfertaTable({
  items,
  totalProgramaCount,
  hasActiveFilters,
  onResetFilters,
  onCreateSeccion,
  onView,
  onEdit,
  onToggleSuspender,
}) {
  return (
    <section
      aria-label="Oferta de secciones del programa"
      className="w-full overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          {totalProgramaCount === 0 ? (
            <>
              <p className="text-sm font-medium text-ink">
                No hay secciones registradas en este programa para el período.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={onCreateSeccion}
                className="mt-4"
              >
                <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Nueva Sección</span>
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm font-medium text-ink">
                No se encontraron secciones con los filtros aplicados.
              </p>
              {hasActiveFilters && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onResetFilters}
                  className="mt-4"
                >
                  <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Limpiar filtros</span>
                </Button>
              )}
            </>
          )}
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1060px] border-collapse text-left text-sm">
            <thead className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">Código</th>
                <th className="px-4 py-3">Unidad Curricular</th>
                <th className="px-4 py-3 whitespace-nowrap">Sección</th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Cohorte y Término
                </th>
                <th className="px-4 py-3">Docente Asignado</th>
                <th className="px-4 py-3">Horario y Aula</th>
                <th className="px-3 py-3 text-center whitespace-nowrap">
                  Cupo
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Estado</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {items.map((item) => {
                const alertasDocente = item._alertas.filter(
                  (a) =>
                    a.code === 'GRADO_DOCENTE_INFERIOR' ||
                    a.code === 'DOCENTE_NO_DISPONIBLE',
                )
                const alertasHorario = item._alertas.filter(
                  (a) =>
                    a.code === 'SIN_HORARIO_O_ESPACIO' ||
                    a.code === 'CHOQUE_DOCENTE' ||
                    a.code === 'CHOQUE_AULA',
                )
                const gradoEfectivo =
                  item._docenteLive?.gradoAcademico ||
                  item.docente?.gradoAcademico
                const creditos = Number(item.unidadesCredito ?? 0)
                const creditosTexto = `${creditos} ${creditos === 1 ? 'crédito' : 'créditos'}`

                return (
                  <tr
                    key={item.id}
                    className="transition-colors duration-100 hover:bg-surface-subtle/45"
                  >
                    <td className="px-4 py-3 align-top font-mono text-xs font-semibold text-ink tabular-nums whitespace-nowrap">
                      {item.codigoAsignatura}
                    </td>

                    <td className="px-4 py-3 align-top">
                      <p className="max-w-[240px] text-sm font-medium text-ink">
                        {item.nombreAsignatura}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-secondary tabular-nums">
                        {creditosTexto}
                      </p>
                    </td>

                    <td className="px-4 py-3 align-top text-sm text-ink tabular-nums whitespace-nowrap">
                      Sección {item.seccion}
                    </td>

                    <td className="px-4 py-3 align-top text-sm text-ink tabular-nums whitespace-nowrap">
                      Cohorte {item.codigoCohorte} · Término {item.termino}
                    </td>

                    <td className="px-4 py-3 align-top">
                      <p className="text-sm font-medium text-ink">
                        {item._docenteLive?.nombreCompleto ||
                          item.docente?.nombreCompleto ||
                          'Sin asignar'}
                      </p>
                      {gradoEfectivo && (
                        <p className="mt-0.5 text-xs text-ink-secondary">
                          {gradoEfectivo}
                        </p>
                      )}
                      <AlertaInlineLines alertas={alertasDocente} />
                    </td>

                    <td className="px-4 py-3 align-top">
                      {item.horarios?.length > 0 ? (
                        <ul className="space-y-0.5 text-sm text-ink tabular-nums">
                          {item.horarios.map((bloque, idx) => (
                            <li key={`${item.id}-hor-${idx}`}>
                              {formatHorarioLine(bloque)}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-xs text-ink-secondary">
                          Sin horario definido
                        </span>
                      )}
                      <AlertaInlineLines alertas={alertasHorario} />
                    </td>

                    <td className="px-3 py-3 text-center align-top font-mono text-sm font-semibold text-ink tabular-nums">
                      {item.cupoMaximo}
                    </td>

                    <td className="px-4 py-3 align-top text-sm font-medium text-ink whitespace-nowrap">
                      {item.estado}
                    </td>

                    <td className="px-4 py-2.5 text-right align-top whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1 whitespace-nowrap">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onView(item.id)}
                          className="h-8 px-2 text-xs whitespace-nowrap"
                        >
                          <Eye size={14} strokeWidth={1.75} aria-hidden="true" />
                          <span>Ver</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit(item)}
                          className="h-8 px-2 text-xs whitespace-nowrap"
                        >
                          <Pencil
                            size={13}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Editar</span>
                        </Button>
                        {item.estado !== 'Cerrada' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onToggleSuspender(item.id)}
                            className={cn(
                              'h-8 px-2 text-xs whitespace-nowrap',
                              item.estado === 'Suspendida'
                                ? 'text-success hover:text-success'
                                : 'text-ink-secondary hover:text-danger',
                            )}
                          >
                            {item.estado === 'Suspendida' ? (
                              <>
                                <RotateCcw
                                  size={13}
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                                <span>Reactivar</span>
                              </>
                            ) : (
                              <>
                                <Ban
                                  size={13}
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                                <span>Suspender</span>
                              </>
                            )}
                          </Button>
                        )}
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
