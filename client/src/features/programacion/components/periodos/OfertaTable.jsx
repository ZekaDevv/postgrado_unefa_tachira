import { Ban, Eye, Pencil, Plus, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { cn } from '../../../../utils/cn'
import { formatHorarioLine } from '../../utils/programacionSelectors'
import { AlertaSeccionBadge, EstadoSeccionBadge } from './ProgramacionBadges'

export function OfertaTable({
  items,
  totalPeriodoCount,
  hasActiveFilters,
  onResetFilters,
  onCreateSeccion,
  onView,
  onEdit,
  onEditCohorteById,
  onToggleSuspender,
}) {
  return (
    <section
      aria-label="Tabla general de oferta académica"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          {totalPeriodoCount === 0 ? (
            <>
              <p className="text-sm font-medium text-ink">
                Este período aún no tiene secciones ofertadas.
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Carga las unidades curriculares, docentes y aulas del período.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={onCreateSeccion}
                className="mt-4"
              >
                <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Crear primera sección</span>
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm font-medium text-ink">
                No se encontraron secciones con los filtros aplicados.
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Ajusta los criterios de búsqueda o limpia los filtros activos.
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
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px] border-collapse text-left text-sm">
            <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <tr>
                <th className="px-4 py-3">Unidad Curricular</th>
                <th className="px-4 py-3">Programa y Cohorte</th>
                <th className="px-4 py-3">Docente Asignado</th>
                <th className="px-4 py-3">Horario y Aula</th>
                <th className="px-3 py-3 text-center">Cupo</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3 text-right">Acciones</th>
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

                return (
                  <tr
                    key={item.id}
                    className="transition-colors duration-100 hover:bg-surface-subtle/50"
                  >
                    <td className="px-4 py-2.5 align-top">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-ink-secondary tabular-nums">
                        <span className="font-semibold text-ink">
                          {item.codigoAsignatura}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Sec. {item.seccion}</span>
                      </div>
                      <p className="mt-0.5 max-w-[250px] font-medium text-ink">
                        {item.nombreAsignatura}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                        {item.unidadesCredito} UC
                      </p>
                    </td>

                    <td className="px-4 py-2.5 align-top">
                      <p className="max-w-[240px] font-medium text-ink">
                        {item.programaNombre}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-ink-muted tabular-nums">
                        <span>
                          Cohorte{' '}
                          <span className="font-mono text-ink-secondary">
                            {item.codigoCohorte}
                          </span>{' '}
                          · Término {item.termino}
                        </span>
                        <button
                          type="button"
                          onClick={() => onEditCohorteById(item.cohorteId)}
                          className="font-medium text-accent hover:text-accent-hover hover:underline"
                        >
                          Editar cohorte
                        </button>
                      </div>
                    </td>

                    <td className="px-4 py-2.5 align-top">
                      <div>
                        <p className="font-medium text-ink">
                          {item._docenteLive?.nombreCompleto ||
                            item.docente?.nombreCompleto ||
                            '—'}
                        </p>
                        {gradoEfectivo && (
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {gradoEfectivo}
                          </p>
                        )}
                      </div>
                      {alertasDocente.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {alertasDocente.map((alerta) => (
                            <AlertaSeccionBadge
                              key={alerta.code}
                              severity={alerta.severity}
                              label={alerta.label}
                              detail={alerta.detail}
                            />
                          ))}
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-2.5 align-top text-xs">
                      {item.horarios?.length > 0 ? (
                        <ul className="space-y-0.5 text-ink tabular-nums">
                          {item.horarios.map((bloque, idx) => (
                            <li key={`${item.id}-hor-${idx}`}>
                              {formatHorarioLine(bloque)}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-ink-muted">
                          Sin horario definido
                        </span>
                      )}
                      {alertasHorario.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {alertasHorario.map((alerta) => (
                            <AlertaSeccionBadge
                              key={alerta.code}
                              severity={alerta.severity}
                              label={alerta.label}
                              detail={alerta.detail}
                            />
                          ))}
                        </div>
                      )}
                    </td>

                    <td className="px-3 py-2.5 text-center align-top font-mono text-sm font-semibold text-ink tabular-nums">
                      {item.cupoMaximo}
                    </td>

                    <td className="px-4 py-2.5 align-top">
                      <EstadoSeccionBadge estado={item.estado} />
                    </td>

                    <td className="px-4 py-2 text-right align-top whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onView(item.id)}
                          aria-label={`Ver detalle de ${item.codigoAsignatura} sección ${item.seccion}`}
                          className="h-8 px-2 text-xs"
                        >
                          <Eye size={14} strokeWidth={1.75} aria-hidden="true" />
                          <span>Ver</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit(item)}
                          aria-label={`Editar ${item.codigoAsignatura} sección ${item.seccion}`}
                          className="h-8 px-2 text-xs"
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
                            aria-label={
                              item.estado === 'Suspendida'
                                ? `Reactivar ${item.codigoAsignatura} sección ${item.seccion}`
                                : `Suspender ${item.codigoAsignatura} sección ${item.seccion}`
                            }
                            className={cn(
                              'h-8 px-2 text-xs',
                              item.estado === 'Suspendida'
                                ? 'text-success hover:text-success'
                                : 'text-ink-muted hover:text-danger',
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
