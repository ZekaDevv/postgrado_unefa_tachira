import { useMemo, useState } from 'react'
import { CheckCircle2, Eye, RotateCcw, Search, UserX, X } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { cn } from '../../utils/cn'
import { PersonalDetalleModal } from './PersonalDetalleModal'
import {
  formatRolesList,
  getApellidosYNombres,
  ROLES_ACADEMICOS,
  usePersonalAcademico,
} from './usePersonalAcademico'

export function AsignacionesCargaPage() {
  const {
    personal,
    filteredPersonal,
    searchQuery,
    setSearchQuery,
    rolFilter,
    setRolFilter,
    toggleDisponibilidad,
    resetFilters,
  } = usePersonalAcademico()

  const [disponibilidadFilter, setDisponibilidadFilter] = useState('')
  const [viewingPersonId, setViewingPersonId] = useState(null)

  const viewingPerson = viewingPersonId
    ? (personal.find((item) => item.id === viewingPersonId) ?? null)
    : null

  const rows = useMemo(() => {
    const filtered = filteredPersonal.filter((item) => {
      if (disponibilidadFilter === 'disponible') return item.disponible
      if (disponibilidadFilter === 'no-disponible') return !item.disponible
      return true
    })

    return [...filtered].sort((a, b) => b.tutoriasActivas - a.tutoriasActivas)
  }, [filteredPersonal, disponibilidadFilter])

  const summary = useMemo(() => {
    const totalTutorias = personal.reduce(
      (sum, item) => sum + item.tutoriasActivas,
      0,
    )
    const activos = personal.filter((item) => item.disponible).length
    const tutoresHabilitados = personal.filter((item) =>
      item.roles.includes('Tutor'),
    ).length
    return { totalTutorias, activos, tutoresHabilitados }
  }, [personal])

  const hasFilters = Boolean(
    searchQuery.trim() || rolFilter || disponibilidadFilter,
  )

  const handleClearAll = () => {
    resetFilters()
    setDisponibilidadFilter('')
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      {/* Encabezado */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Carga Académica
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-ink-secondary tabular-nums">
          <span>
            Tutorías activas:{' '}
            <strong className="font-semibold text-ink">
              {summary.totalTutorias}
            </strong>
          </span>
          <span aria-hidden="true" className="text-edge-strong">
            |
          </span>
          <span>
            Tutores habilitados:{' '}
            <strong className="font-semibold text-ink">
              {summary.tutoresHabilitados}
            </strong>
          </span>
          <span aria-hidden="true" className="text-edge-strong">
            |
          </span>
          <span>
            Personal activo:{' '}
            <strong className="font-semibold text-ink">
              {summary.activos}
            </strong>
          </span>
        </div>
      </div>

      {/* Filtros */}
      <section
        aria-label="Filtros de carga y estado"
        className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <label
              htmlFor="carga-search"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Buscar por cédula o nombre
            </label>
            <div className="relative">
              <Search
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
              />
              <Input
                id="carga-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Ej. V-09.834.120 o Méndez Julio"
                className="pr-9 pl-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute inset-y-0 right-0 flex w-9 items-center justify-center rounded-r-[var(--radius-md)] text-ink-muted hover:text-ink"
                >
                  <X size={14} strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="carga-rol"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Rol Académico
            </label>
            <select
              id="carga-rol"
              value={rolFilter}
              onChange={(event) => setRolFilter(event.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
            >
              <option value="">Todos los roles</option>
              {ROLES_ACADEMICOS.map((rol) => (
                <option key={rol} value={rol}>
                  {rol}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="carga-disponibilidad"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Estado
            </label>
            <select
              id="carga-disponibilidad"
              value={disponibilidadFilter}
              onChange={(event) => setDisponibilidadFilter(event.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
            >
              <option value="">Todos los estados</option>
              <option value="disponible">Solo activos</option>
              <option value="no-disponible">Inactivos</option>
            </select>
          </div>
        </div>

        {hasFilters && (
          <div className="mt-2.5 flex items-center justify-between border-t border-edge/70 pt-2 text-xs text-ink-muted">
            <span className="tabular-nums">
              Mostrando <strong className="text-ink">{rows.length}</strong> de{' '}
              <strong className="text-ink">{personal.length}</strong> registros
            </span>
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          </div>
        )}
      </section>

      {/* Tabla densa de carga de tutorías */}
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
                <th scope="col" className="px-3 py-2.5 text-center whitespace-nowrap">
                  Tutorías
                </th>
                <th scope="col" className="px-3.5 py-2.5 whitespace-nowrap">
                  Estado
                </th>
                <th scope="col" className="px-3.5 py-2.5 text-right whitespace-nowrap">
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
                        onClick={handleClearAll}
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

                      <td className="px-3.5 py-2 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setViewingPersonId(person.id)}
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
                            onClick={() => toggleDisponibilidad(person.id)}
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

      <PersonalDetalleModal
        person={viewingPerson}
        onClose={() => setViewingPersonId(null)}
      />
    </div>
  )
}
