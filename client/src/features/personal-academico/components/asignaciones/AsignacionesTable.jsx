import { ClipboardList, Eye } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { getApellidosYNombres } from '../../utils/personalAcademicoSelectors'

export function AsignacionesTable({
  rows,
  hasFilters,
  onClearAll,
  onViewCartilla,
  onAssignCarga,
}) {
  return (
    <section aria-label="Tabla de carga académica docente">
      <div className="w-full overflow-x-auto rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs">
        <table className="w-full table-auto border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-edge bg-surface-subtle text-xs font-medium tracking-wide text-ink-muted uppercase">
              <th scope="col" className="px-3 py-2.5 whitespace-nowrap">
                Cédula
              </th>
              <th scope="col" className="px-3 py-2.5 whitespace-nowrap">
                Grado Académico
              </th>
              <th scope="col" className="px-3 py-2.5 whitespace-nowrap">
                Docente
              </th>
              <th scope="col" className="min-w-[260px] px-3 py-2.5">
                Unidades Curriculares y Seminarios
              </th>
              <th
                scope="col"
                className="px-2.5 py-2.5 text-center whitespace-nowrap"
              >
                Tutorías Activas
              </th>
              <th
                scope="col"
                className="px-2.5 py-2.5 text-center whitespace-nowrap"
              >
                Jurados Asignados
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 text-right whitespace-nowrap"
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
                    No hay docentes que coincidan con el filtro seleccionado.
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
              rows.map(
                ({ person, unidadesPrograma, totalTutorias, totalJurados }) => {
                  const apellidosNombres = getApellidosYNombres(person)
                  const unidades =
                    unidadesPrograma ?? person.unidadesCurriculares

                  return (
                    <tr
                      key={person.id}
                      className="transition-colors duration-100 hover:bg-surface-subtle/50"
                    >
                      <td className="px-3 py-2.5 align-middle font-mono text-[13px] font-medium whitespace-nowrap text-ink tabular-nums">
                        {person.cedula}
                      </td>

                      <td className="px-3 py-2.5 align-middle whitespace-nowrap text-ink">
                        {person.gradoAcademico}
                      </td>

                      <td className="px-3 py-2.5 align-middle font-medium whitespace-nowrap text-ink">
                        <div className="flex items-center gap-2.5">
                          <PersonAvatar
                            src={person.fotoUrl || person.foto}
                            name={`${person.nombres ?? ''} ${person.apellidos ?? ''}`.trim()}
                            size="xs"
                          />
                          <span>{apellidosNombres}</span>
                        </div>
                      </td>

                    <td className="min-w-[260px] max-w-[360px] px-3 py-2.5 align-middle text-xs text-ink">
                      {unidades.length === 0 ? (
                        <span className="text-ink-muted">Sin asignación</span>
                      ) : (
                        <ul className="space-y-0.5">
                          {unidades.map((u) => (
                            <li
                              key={u.id}
                              title={
                                u.codigo
                                  ? `${u.codigo} — ${u.nombre}`
                                  : u.nombre
                              }
                              className="line-clamp-1 font-medium"
                            >
                              {u.codigo ? `${u.codigo} — ` : ''}
                              {u.nombre}
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>

                    <td className="px-2.5 py-2.5 text-center align-middle font-mono text-sm font-medium whitespace-nowrap text-ink tabular-nums">
                      {totalTutorias}
                    </td>

                    <td className="px-2.5 py-2.5 text-center align-middle font-mono text-sm font-medium whitespace-nowrap text-ink tabular-nums">
                      {totalJurados}
                    </td>

                    <td className="px-3 py-2 text-right align-middle whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1 whitespace-nowrap">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onViewCartilla(person.id)}
                          aria-label={`Ver cartilla de carga de ${apellidosNombres}`}
                          className="h-8 px-2 text-xs whitespace-nowrap"
                        >
                          <Eye
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Ver cartilla de carga</span>
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onAssignCarga(person.id)}
                          aria-label={`Asignar carga a ${apellidosNombres}`}
                          className="h-8 px-2 text-xs whitespace-nowrap"
                        >
                          <ClipboardList
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Asignar carga</span>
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
