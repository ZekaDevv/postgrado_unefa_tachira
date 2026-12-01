import {
  Ban,
  Eye,
  GraduationCap,
  Pencil,
  Plus,
  RotateCcw,
} from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { cn } from '../../../../utils/cn'
import { formatHorarioLine } from '../../utils/programacionSelectors'
import {
  AlertaSeccionBadge,
  EstadoCohorteBadge,
  EstadoSeccionBadge,
} from './ProgramacionBadges'

export function OfertaCohorteCard({
  cohorte,
  secciones,
  onCreateSeccion,
  onEditCohorte,
  onView,
  onEdit,
  onToggleSuspender,
}) {
  return (
    <Card className="overflow-hidden shadow-xs">
      <Card.Header className="flex-row flex-wrap items-center justify-between gap-3 border-b border-edge bg-surface-subtle/50 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-brand dark:text-accent"
          >
            <GraduationCap size={16} strokeWidth={1.75} />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-ink-secondary">
                {cohorte.programaId}
              </span>
              <Card.Title className="font-serif text-base font-semibold text-ink">
                {cohorte.programaNombre}
              </Card.Title>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-secondary tabular-nums">
              <span>
                Cohorte{' '}
                <strong className="font-mono font-semibold text-ink">
                  {cohorte.codigoCohorte}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>Término {cohorte.termino}</span>
              <span aria-hidden="true">·</span>
              <EstadoCohorteBadge estado={cohorte.estado} />
              <span aria-hidden="true">·</span>
              <span>
                <strong className="text-ink">{secciones.length}</strong>{' '}
                {secciones.length === 1 ? 'sección' : 'secciones'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onEditCohorte(cohorte)}
          >
            <Pencil size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Editar Cohorte</span>
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onCreateSeccion(cohorte.id)}
          >
            <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Agregar Sección</span>
          </Button>
        </div>
      </Card.Header>

      <Card.Content className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-edge bg-surface-subtle/30 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <th scope="col" className="px-4 py-2.5">
                  Unidad Curricular
                </th>
                <th scope="col" className="px-4 py-2.5">
                  Docente Asignado
                </th>
                <th scope="col" className="px-4 py-2.5">
                  Horario y Aula
                </th>
                <th scope="col" className="px-3 py-2.5 text-center">
                  Cupo
                </th>
                <th scope="col" className="px-4 py-2.5">
                  Estado
                </th>
                <th scope="col" className="px-4 py-2.5 text-right">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {secciones.map((item) => {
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
                    className="transition-colors duration-100 hover:bg-surface-subtle/40"
                  >
                    <td className="px-4 py-2.5 align-top">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-ink-secondary tabular-nums">
                        <span className="font-semibold text-ink">
                          {item.codigoAsignatura}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Sec. {item.seccion}</span>
                      </div>
                      <p className="mt-0.5 font-medium text-ink">
                        {item.nombreAsignatura}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                        {item.unidadesCredito} UC
                      </p>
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
                            <li key={`${item.id}-grp-hor-${idx}`}>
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
      </Card.Content>
    </Card>
  )
}
