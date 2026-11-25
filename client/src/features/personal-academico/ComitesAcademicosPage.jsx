import { useMemo, useState } from 'react'
import { Eye, GraduationCap, Users } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { cn } from '../../utils/cn'
import { PersonalDetalleModal } from './PersonalDetalleModal'
import {
  formatVinculacion,
  getApellidosYNombres,
  PROGRAMAS_POSTGRADO,
  usePersonalAcademico,
} from './usePersonalAcademico'

const COMITE_ROLE = 'Miembro de Comité Académico'

function getProgramaNivel(programa) {
  return programa.startsWith('Doctorado') ? 'Doctorado' : 'Maestría'
}

export function ComitesAcademicosPage() {
  const { personal } = usePersonalAcademico()
  const [selectedPrograma, setSelectedPrograma] = useState('')
  const [viewingPersonId, setViewingPersonId] = useState(null)

  const viewingPerson = viewingPersonId
    ? (personal.find((item) => item.id === viewingPersonId) ?? null)
    : null

  const comitesPorPrograma = useMemo(() => {
    return PROGRAMAS_POSTGRADO.filter(
      (programa) => !selectedPrograma || programa === selectedPrograma,
    ).map((programa) => {
      const miembros = personal.filter(
        (person) =>
          person.roles.includes(COMITE_ROLE) &&
          person.programas.includes(programa),
      )
      return {
        programa,
        nivel: getProgramaNivel(programa),
        miembros,
      }
    })
  }, [personal, selectedPrograma])

  const totalMiembrosUnicos = useMemo(
    () =>
      personal.filter((person) => person.roles.includes(COMITE_ROLE)).length,
    [personal],
  )

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      {/* Encabezado */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Comités Académicos
          </h1>
        </div>

        <div className="text-right text-xs text-ink-secondary tabular-nums">
          <span className="font-medium text-ink">
            {PROGRAMAS_POSTGRADO.length} programas
          </span>{' '}
          · {totalMiembrosUnicos} miembros designados
        </div>
      </div>

      {/* Selector de programa */}
      <div className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <label
          htmlFor="comite-programa-filter"
          className="text-xs font-semibold tracking-wider text-ink-secondary uppercase"
        >
          Filtrar por Programa
        </label>
        <select
          id="comite-programa-filter"
          value={selectedPrograma}
          onChange={(event) => setSelectedPrograma(event.target.value)}
          className="h-9 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent sm:w-96"
        >
          <option value="">Todos los programas (5)</option>
          {PROGRAMAS_POSTGRADO.map((programa) => (
            <option key={programa} value={programa}>
              {programa}
            </option>
          ))}
        </select>
      </div>

      {/* Lista de programas y miembros de comité */}
      <div className="space-y-3.5">
        {comitesPorPrograma.map(({ programa, nivel, miembros }) => (
          <Card key={programa} className="overflow-hidden shadow-xs">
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
                  {miembros.length}{' '}
                  {miembros.length === 1 ? 'miembro' : 'miembros'}
                </span>
              </span>
            </Card.Header>

            <Card.Content className="p-0">
              {miembros.length === 0 ? (
                <div className="px-5 py-6 text-center text-xs text-ink-muted">
                  No hay personal académico designado como Miembro de Comité
                  Académico en este programa.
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
                        <th scope="col" className="px-3.5 py-2 text-right whitespace-nowrap">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-edge">
                      {miembros.map((person) => {
                        const apellidosNombres = getApellidosYNombres(person)
                        const vinculacion = formatVinculacion(person)
                        const isActivo = person.disponible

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
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    'h-1.5 w-1.5 rounded-full',
                                    isActivo ? 'bg-success' : 'bg-ink-muted',
                                  )}
                                />
                                <span
                                  className={
                                    isActivo ? 'text-success' : 'text-ink-muted'
                                  }
                                >
                                  {isActivo ? 'Activo' : 'Inactivo'}
                                </span>
                              </span>
                            </td>
                            <td className="px-3.5 py-1.5 text-right whitespace-nowrap">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setViewingPersonId(person.id)}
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
        ))}
      </div>

      <PersonalDetalleModal
        person={viewingPerson}
        onClose={() => setViewingPersonId(null)}
      />
    </div>
  )
}
