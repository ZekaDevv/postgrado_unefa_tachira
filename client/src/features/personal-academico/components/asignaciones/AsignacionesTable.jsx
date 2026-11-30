import { CheckCircle2, Eye, UserX } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { cn } from '../../../../utils/cn'
import {
  formatRolesList,
  getApellidosYNombres,
} from '../../utils/personalAcademicoSelectors'
import { DisponibilidadStatus } from '../shared/DisponibilidadStatus'

export function AsignacionesTable({
  rows,
  hasFilters,
  onClearAll,
  onView,
  onToggleDisponibilidad,
}) {
  return (
    <section aria-label="Tabla de carga de tutorías y estado">
      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs">
        <table className="w-full min-w-[960px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                Cédula
              </th>
              <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                Apellidos y Nombres
              </th>
              <th scope="col" className="px-3.5 py-2.5">
                Programas Adscritos
              </th>
              <th scope="col" className="px-3.5 py-2.5">
                Roles Habilitados
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 text-center whitespace-nowrap"
              >
                Tutorías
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
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-10 text-center">
                  <p className="text-sm font-medium text-ink">
                    No hay personal académico que coincida con los filtros.
                  </p>
                  {hasFilters && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={onClearAll}
                      className="mt-3"
                    >
                      Restablecer filtros
                    </Button>
                  )}
                </td>
              </tr>
            ) : (
              rows.map((person) => {
                const apellidosNombres = getApellidosYNombres(person)
                const rolesText = formatRolesList(person.roles)
                const isActivo = person.disponible

                return (
                  <tr
                    key={person.id}
                    className="transition-colors duration-100 hover:bg-surface-subtle/50"
                  >
                    <td className="px-3.5 py-2.5 font-mono text-[13px] font-medium whitespace-nowrap text-ink tabular-nums">
                      {person.cedula}
                    </td>

                    <td className="px-3.5 py-2.5 font-medium whitespace-nowrap text-ink">
                      {apellidosNombres}
                    </td>

                    <td className="px-3.5 py-2.5 text-xs text-ink-secondary">
                      {person.programas.join(', ')}
                    </td>

                    <td className="px-3.5 py-2.5 text-xs text-ink-secondary">
                      {rolesText}
                    </td>

                    <td className="px-3 py-2.5 text-center font-mono text-sm font-semibold whitespace-nowrap text-ink tabular-nums">
                      {person.tutoriasActivas}
                    </td>

                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      <DisponibilidadStatus isActivo={isActivo} />
                    </td>

                    <td className="px-3.5 py-2 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onView(person.id)}
                          aria-label={`Ver ficha de ${apellidosNombres}`}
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
                          onClick={() => onToggleDisponibilidad(person.id)}
                          aria-label={
                            isActivo
                              ? `Inactivar a ${apellidosNombres}`
                              : `Reactivar a ${apellidosNombres}`
                          }
                          title={isActivo ? 'Inactivar' : 'Reactivar'}
                          className={cn(
                            'h-8 px-2 text-xs',
                            isActivo
                              ? 'text-ink-muted hover:text-danger'
                              : 'text-success hover:text-success',
                          )}
                        >
                          {isActivo ? (
                            <>
                              <UserX
                                size={13}
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              <span>Inactivar</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2
                                size={13}
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              <span>Reactivar</span>
                            </>
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
