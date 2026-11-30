import { useEffect, useRef, useState } from 'react'
import {
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Eye,
  FileDown,
  Pencil,
  RotateCcw,
  Search,
  UserPlus,
  UserX,
  X,
} from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { cn } from '../../utils/cn'
import { ExportarPersonalModal } from './ExportarPersonalModal'
import { PersonalDetalleModal } from './PersonalDetalleModal'
import { PersonalFormModal } from './PersonalFormModal'
import {
  formatRolesList,
  formatVinculacion,
  getApellidosYNombres,
  GRADOS_ACADEMICOS,
  PROCEDENCIAS,
  ROLES_ACADEMICOS,
  usePersonalAcademico,
} from './usePersonalAcademico'

export function DirectorioPage() {
  const {
    personal,
    filteredPersonal,
    stats,
    searchQuery,
    setSearchQuery,
    gradoFilter,
    setGradoFilter,
    procedenciaFilter,
    setProcedenciaFilter,
    rolFilter,
    setRolFilter,
    hasActiveFilters,
    resetFilters,
    addPersonal,
    updatePersonal,
    toggleDisponibilidad,
  } = usePersonalAcademico()

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isExportModalOpen, setIsExportModalOpen] = useState(false)
  const [editingPerson, setEditingPerson] = useState(null)
  const [viewingPersonId, setViewingPersonId] = useState(null)
  const [selectedIds, setSelectedIds] = useState([])

  const headerCheckboxRef = useRef(null)

  const viewingPerson = viewingPersonId
    ? (personal.find((item) => item.id === viewingPersonId) ?? null)
    : null

  // Lógica de selección de checkboxes
  const visibleIds = filteredPersonal.map((person) => person.id)
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id))
  const someVisibleSelected =
    visibleIds.some((id) => selectedIds.includes(id)) && !allVisibleSelected

  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate = someVisibleSelected
    }
  }, [someVisibleSelected])

  const handleToggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)))
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])))
    }
  }

  const handleToggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleOpenCreate = () => {
    setEditingPerson(null)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (person) => {
    setEditingPerson(person)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingPerson(null)
  }

  const handleSaveForm = (formData) => {
    if (editingPerson?.id) {
      updatePersonal(editingPerson.id, formData)
    } else {
      addPersonal(formData)
    }
    handleCloseForm()
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      {/* Encabezado de página */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Personal Académico
          </h1>
        </div>

        {/* Acciones principales superiores */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsExportModalOpen(true)}
            className="shrink-0"
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Listado</span>
            {selectedIds.length > 0 && (
              <span className="ml-1 rounded-[var(--radius-xs)] bg-accent-subtle px-1.5 py-0.2 font-mono text-xs font-semibold text-accent">
                {selectedIds.length}
              </span>
            )}
          </Button>

          <Button
            variant="primary"
            size="md"
            onClick={handleOpenCreate}
            className="shrink-0"
          >
            <UserPlus size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Registrar Personal</span>
          </Button>
        </div>
      </div>

      {/* Resumen estadístico minimalista y desplegable */}
      <section
        aria-label="Resumen estadístico del personal académico"
        className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
      >
        <button
          type="button"
          onClick={() => setIsSummaryOpen((prev) => !prev)}
          aria-expanded={isSummaryOpen}
          aria-controls="personal-resumen-panel"
          className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-150 hover:bg-surface-subtle/60"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <BarChart3
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-accent"
              />
              <span>Resumen administrativo</span>
            </span>

            {!isSummaryOpen && (
              <span className="text-xs text-ink-muted tabular-nums">
                Total: {stats.total} · Doctores: {stats.doctores} · Magísteres:{' '}
                {stats.magisteres} · Externos: {stats.externos}
              </span>
            )}
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-ink-secondary">
            <span>{isSummaryOpen ? 'Ocultar' : 'Mostrar'}</span>
            <ChevronDown
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className={cn(
                'transition-transform duration-200',
                isSummaryOpen && 'rotate-180',
              )}
            />
          </span>
        </button>

        {isSummaryOpen && (
          <div
            id="personal-resumen-panel"
            className="grid grid-cols-2 divide-x divide-y divide-edge border-t border-edge sm:grid-cols-4 sm:divide-y-0"
          >
            <div className="px-4 py-2.5">
              <p className="text-xs font-medium text-ink-muted">
                Total Personal
              </p>
              <p className="mt-0.5 text-lg font-bold tracking-tight text-ink tabular-nums">
                {stats.total}
              </p>
            </div>
            <div className="px-4 py-2.5">
              <p className="text-xs font-medium text-ink-muted">Doctores</p>
              <p className="mt-0.5 text-lg font-bold tracking-tight text-ink tabular-nums">
                {stats.doctores}
              </p>
            </div>
            <div className="px-4 py-2.5">
              <p className="text-xs font-medium text-ink-muted">Magísteres</p>
              <p className="mt-0.5 text-lg font-bold tracking-tight text-ink tabular-nums">
                {stats.magisteres}
              </p>
            </div>
            <div className="px-4 py-2.5">
              <p className="text-xs font-medium text-ink-muted">Externos</p>
              <p className="mt-0.5 text-lg font-bold tracking-tight text-ink tabular-nums">
                {stats.externos}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Barra de filtros */}
      <section
        aria-label="Filtros de búsqueda"
        className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-5">
            <label
              htmlFor="dir-search"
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
                id="dir-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Ej. V-14.892.103 o Méndez Julio"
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

          <div className="sm:col-span-1 md:col-span-2">
            <label
              htmlFor="dir-grado"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Grado Académico
            </label>
            <select
              id="dir-grado"
              value={gradoFilter}
              onChange={(event) => setGradoFilter(event.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
            >
              <option value="">Todos</option>
              {GRADOS_ACADEMICOS.map((grado) => (
                <option key={grado} value={grado}>
                  {grado}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-1 md:col-span-2">
            <label
              htmlFor="dir-procedencia"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Procedencia
            </label>
            <select
              id="dir-procedencia"
              value={procedenciaFilter}
              onChange={(event) => setProcedenciaFilter(event.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
            >
              <option value="">Todas</option>
              {PROCEDENCIAS.map((proc) => (
                <option key={proc} value={proc}>
                  {proc}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-1 md:col-span-3">
            <label
              htmlFor="dir-rol"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Rol Académico
            </label>
            <select
              id="dir-rol"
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
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-3 tabular-nums">
            <span>
              Mostrando <strong className="text-ink">{filteredPersonal.length}</strong>{' '}
              de <strong className="text-ink">{personal.length}</strong>{' '}
              registros
            </span>
            {selectedIds.length > 0 && (
              <>
                <span aria-hidden="true" className="text-edge-strong">
                  |
                </span>
                <span className="font-medium text-accent">
                  {selectedIds.length}{' '}
                  {selectedIds.length === 1
                    ? 'seleccionado'
                    : 'seleccionados'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="text-xs text-ink-muted hover:text-ink underline"
                >
                  Deseleccionar todos
                </button>
              </>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>
      </section>

      {/* Tabla densa estilo ERP universitario con selección opcional */}
      <section aria-label="Listado de personal académico">
        <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs">
          <table className="w-full min-w-[1020px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                {/* Columna inicial con checkbox para seleccionar todos */}
                <th
                  scope="col"
                  className="w-10 px-3 py-2.5 text-center whitespace-nowrap"
                >
                  <input
                    ref={headerCheckboxRef}
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={handleToggleSelectAll}
                    aria-label="Seleccionar o deseleccionar todos los registros visibles"
                    className="h-3.5 w-3.5 rounded border-edge-strong accent-accent cursor-pointer"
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
              {filteredPersonal.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-10 text-center">
                    <p className="text-sm font-medium text-ink">
                      No se encontraron registros con los criterios actuales.
                    </p>
                    {hasActiveFilters && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={resetFilters}
                        className="mt-3"
                      >
                        Restablecer filtros
                      </Button>
                    )}
                  </td>
                </tr>
              ) : (
                filteredPersonal.map((person) => {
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
                      {/* Checkbox de selección de fila */}
                      <td className="w-10 px-3 py-2.5 text-center whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={isRowSelected}
                          onChange={() => handleToggleSelectRow(person.id)}
                          aria-label={`Seleccionar a ${apellidosNombres}`}
                          className="h-3.5 w-3.5 rounded border-edge-strong accent-accent cursor-pointer"
                        />
                      </td>

                      {/* CÉDULA */}
                      <td className="px-3.5 py-2.5 font-mono text-[13px] font-medium whitespace-nowrap text-ink tabular-nums">
                        {person.cedula}
                      </td>

                      {/* APELLIDOS Y NOMBRES */}
                      <td className="px-3.5 py-2.5 font-medium whitespace-nowrap text-ink">
                        {apellidosNombres}
                      </td>

                      {/* GRADO */}
                      <td className="px-3.5 py-2.5 whitespace-nowrap text-ink">
                        {person.gradoAcademico}
                      </td>

                      {/* VINCULACIÓN */}
                      <td className="px-3.5 py-2.5 whitespace-nowrap text-ink-secondary">
                        {vinculacionText}
                      </td>

                      {/* ROLES HABILITADOS */}
                      <td className="px-3.5 py-2.5 text-xs text-ink-secondary">
                        {rolesText}
                      </td>

                      {/* TUTORÍAS */}
                      <td className="px-3 py-2.5 text-center font-mono text-sm font-semibold whitespace-nowrap text-ink tabular-nums">
                        {person.tutoriasActivas}
                      </td>

                      {/* ESTADO */}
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

                      {/* ACCIONES */}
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
                            onClick={() => handleOpenEdit(person)}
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

      {/* Modal de exportación e impresión formal */}
      <ExportarPersonalModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        personal={personal}
        filteredPersonal={filteredPersonal}
        selectedIds={selectedIds}
        onClearSelection={() => setSelectedIds([])}
      />

      <PersonalFormModal
        isOpen={isFormOpen}
        initialData={editingPerson}
        existingRecords={personal}
        onClose={handleCloseForm}
        onSave={handleSaveForm}
      />

      <PersonalDetalleModal
        person={viewingPerson}
        onClose={() => setViewingPersonId(null)}
        onEdit={handleOpenEdit}
      />
    </div>
  )
}
