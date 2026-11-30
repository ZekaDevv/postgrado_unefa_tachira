import { Eye, GraduationCap, Users } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import {
  formatVinculacion,
  getApellidosYNombres,
} from '../../utils/personalAcademicoSelectors'
import { DisponibilidadStatus } from '../shared/DisponibilidadStatus'

export function ComiteProgramaCard({ programa, nivel, miembros, onView }) {
  return (
    <Card className="overflow-hidden shadow-xs">
      <Card.Header className="flex-row flex-wrap items-center justify-between gap-3 border-b border-edge bg-surface-subtle/50 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-brand dark:text-accent"
          >
            <GraduationCap size={15} strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="rounded-[var(--radius-xs)] border border-edge bg-surface px-1.5 py-0.2 text-[10px] font-semibold tracking-wide text-ink-secondary uppercase">
                {nivel}
              </span>
              <Card.Title className="font-serif text-base font-semibold text-ink">
                {programa}
              </Card.Title>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-edge bg-surface px-2 py-0.5 text-xs font-medium text-ink tabular-nums">
          <Users
            size={13}
            strokeWidth={1.75}
            aria-hidden="true"
            className="text-accent"
          />
          <span>
            {miembros.length} {miembros.length === 1 ? 'miembro' : 'miembros'}
          </span>
        </span>
      </Card.Header>

      <Card.Content className="p-0">
        {miembros.length === 0 ? (
          <div className="px-5 py-6 text-center text-xs text-ink-muted">
            No hay personal académico designado como Miembro de Comité Académico
            en este programa.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-edge bg-surface-subtle/30 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                  <th scope="col" className="px-3.5 py-2 whitespace-nowrap">
                    Cédula
                  </th>
                  <th scope="col" className="px-3.5 py-2 whitespace-nowrap">
                    Apellidos y Nombres
                  </th>
                  <th scope="col" className="px-3.5 py-2 whitespace-nowrap">
                    Grado
                  </th>
                  <th scope="col" className="px-3.5 py-2 whitespace-nowrap">
                    Vinculación
                  </th>
                  <th scope="col" className="px-3.5 py-2 whitespace-nowrap">
                    Estado
                  </th>
                  <th
                    scope="col"
                    className="px-3.5 py-2 text-right whitespace-nowrap"
                  >
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-edge">
                {miembros.map((person) => {
                  const apellidosNombres = getApellidosYNombres(person)
                  const vinculacion = formatVinculacion(person)

                  return (
                    <tr
                      key={person.id}
                      className="transition-colors duration-100 hover:bg-surface-subtle/40"
                    >
                      <td className="px-3.5 py-2 font-mono text-[13px] font-medium whitespace-nowrap text-ink tabular-nums">
                        {person.cedula}
                      </td>
                      <td className="px-3.5 py-2 font-medium whitespace-nowrap text-ink">
                        {apellidosNombres}
                      </td>
                      <td className="px-3.5 py-2 whitespace-nowrap text-ink">
                        {person.gradoAcademico}
                      </td>
                      <td className="px-3.5 py-2 whitespace-nowrap text-ink-secondary">
                        {vinculacion}
                      </td>
                      <td className="px-3.5 py-2 whitespace-nowrap">
                        <DisponibilidadStatus isActivo={person.disponible} />
                      </td>
                      <td className="px-3.5 py-1.5 text-right whitespace-nowrap">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onView(person.id)}
                          aria-label={`Ver ficha de ${apellidosNombres}`}
                          className="h-7 px-2 text-xs"
                        >
                          <Eye
                            size={13}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Ver</span>
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card.Content>
    </Card>
  )
}
