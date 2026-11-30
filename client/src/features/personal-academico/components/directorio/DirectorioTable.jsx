import { CheckCircle2, Eye, Pencil, UserX } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { cn } from '../../../../utils/cn'
import {
  formatRolesList,
  formatVinculacion,
  getApellidosYNombres,
} from '../../utils/personalAcademicoSelectors'
import { DisponibilidadStatus } from '../shared/DisponibilidadStatus'

export function DirectorioTable({
  items,
  selectedIds,
  headerCheckboxRef,
  allVisibleSelected,
  onToggleSelectAll,
  onToggleSelectRow,
  hasActiveFilters,
  onResetFilters,
  onView,
  onEdit,
  onToggleDisponibilidad,
}) {
  return (
    <section aria-label="Listado de personal académico">
      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs">
        <table className="w-full min-w-[1020px] border-collapse text-left text-sm">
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
                  aria-label="Seleccionar o deseleccionar todos los registros visibles"
                  className="h-3.5 w-3.5 cursor-pointer rounded border-edge-strong accent-accent"
                />
              </th>
              <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                Cédula
              </th>
              <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                Apellidos y Nombres
              </th>
              <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                Grado
              </th>
              <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                Vinculación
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
            {items.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-6 py-10 text-center">
                  <p className="text-sm font-medium text-ink">
                    No se encontraron registros con los criterios actuales.
                  </p>
                  {hasActiveFilters && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={onResetFilters}
                      className="mt-3"
                    >
                      Restablecer filtros
                    </Button>
                  )}
                </td>
              </tr>
            ) : (
              items.map((person) => {
                const apellidosNombres = getApellidosYNombres(person)
                const vinculacionText = formatVinculacion(person)
                const rolesText = formatRolesList(person.roles)
                const isActivo = person.disponible
                const isRowSelected = selectedIds.includes(person.id)

                return (
                  <tr
                    key={person.id}
                    className={cn(
                      'transition-colors duration-100',
                      isRowSelected
                        ? 'bg-accent-subtle/35 hover:bg-accent-subtle/50'
                        : 'hover:bg-surface-subtle/50',
                    )}
                  >
                    <td className="w-10 px-3 py-2.5 text-center whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={isRowSelected}
                        onChange={() => onToggleSelectRow(person.id)}
                        aria-label={`Seleccionar a ${apellidosNombres}`}
                        className="h-3.5 w-3.5 cursor-pointer rounded border-edge-strong accent-accent"
                      />
                    </td>

                    <td className="px-3.5 py-2.5 font-mono text-[13px] font-medium whitespace-nowrap text-ink tabular-nums">
                      {person.cedula}
                    </td>

                    <td className="px-3.5 py-2.5 font-medium whitespace-nowrap text-ink">
                      {apellidosNombres}
                    </td>

                    <td className="px-3.5 py-2.5 whitespace-nowrap text-ink">
                      {person.gradoAcademico}
                    </td>

                    <td className="px-3.5 py-2.5 whitespace-nowrap text-ink-secondary">
                      {vinculacionText}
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
                          onClick={() => onEdit(person)}
                          aria-label={`Editar registro de ${apellidosNombres}`}
                          className="h-8 px-2 text-xs"
                        >
                          <Pencil
                            size={13}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Editar</span>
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
