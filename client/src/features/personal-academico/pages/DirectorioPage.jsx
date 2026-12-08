import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { FileDown, UserPlus } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { CollapsibleSummary } from '../../../components/ui/CollapsibleSummary'
import { DirectorioFiltersBar } from '../components/directorio/DirectorioFiltersBar'
import { DirectorioTable } from '../components/directorio/DirectorioTable'
import { ExportarPersonalModal } from '../components/directorio/ExportarPersonalModal'
import { PersonalFormModal } from '../components/directorio/PersonalFormModal'
import { PersonalDetalleModal } from '../components/shared/PersonalDetalleModal'
import { usePersonalAcademico } from '../hooks/usePersonalAcademico'
import { useRowSelection } from '../hooks/useRowSelection'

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

  const {
    selectedIds,
    headerCheckboxRef,
    allVisibleSelected,
    toggleSelectAll,
    toggleSelectRow,
    clearSelection,
  } = useRowSelection(filteredPersonal)

  const [searchParams, setSearchParams] = useSearchParams()
  const paramBuscar = searchParams.get('buscar') ?? ''
  const paramRol = searchParams.get('rol') ?? ''
  const paramGrado = searchParams.get('grado') ?? ''
  const paramProcedencia = searchParams.get('procedencia') ?? ''

  useEffect(() => {
    if (paramBuscar) setSearchQuery(paramBuscar)
    if (paramRol) setRolFilter(paramRol)
    if (paramGrado) setGradoFilter(paramGrado)
    if (paramProcedencia) setProcedenciaFilter(paramProcedencia)
  }, [
    paramBuscar,
    paramGrado,
    paramProcedencia,
    paramRol,
    setGradoFilter,
    setProcedenciaFilter,
    setRolFilter,
    setSearchQuery,
  ])

  const handleSearchChange = useCallback(
    (value) => {
      setSearchQuery(value)
      if (!value && paramBuscar) {
        setSearchParams(
          (prev) => {
            const next = new URLSearchParams(prev)
            next.delete('buscar')
            return next
          },
          { replace: true },
        )
      }
    },
    [paramBuscar, setSearchParams, setSearchQuery],
  )

  const handleResetAllFilters = useCallback(() => {
    resetFilters()
    if (paramBuscar || paramRol || paramGrado || paramProcedencia) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          next.delete('buscar')
          next.delete('rol')
          next.delete('grado')
          next.delete('procedencia')
          return next
        },
        { replace: true },
      )
    }
  }, [
    paramBuscar,
    paramGrado,
    paramProcedencia,
    paramRol,
    resetFilters,
    setSearchParams,
  ])

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isExportModalOpen, setIsExportModalOpen] = useState(false)
  const [editingPerson, setEditingPerson] = useState(null)
  const [viewingPersonId, setViewingPersonId] = useState(null)

  const viewingPerson = viewingPersonId
    ? (personal.find((item) => item.id === viewingPersonId) ?? null)
    : null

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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Personal Académico
          </h1>
        </div>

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

      <CollapsibleSummary
        panelId="personal-resumen-panel"
        ariaLabel="Resumen estadístico del personal académico"
        title="Resumen administrativo"
        collapsedText={`Total: ${stats.total} · Doctores: ${stats.doctores} · Magísteres: ${stats.magisteres} · Externos: ${stats.externos}`}
        isOpen={isSummaryOpen}
        onToggle={() => setIsSummaryOpen((prev) => !prev)}
      >
        <div className="px-4 py-2.5">
          <p className="text-xs font-medium text-ink-muted">Total Personal</p>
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
      </CollapsibleSummary>

      <DirectorioFiltersBar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        gradoFilter={gradoFilter}
        onGradoChange={setGradoFilter}
        procedenciaFilter={procedenciaFilter}
        onProcedenciaChange={setProcedenciaFilter}
        rolFilter={rolFilter}
        onRolChange={setRolFilter}
        filteredCount={filteredPersonal.length}
        totalCount={personal.length}
        selectedCount={selectedIds.length}
        onClearSelection={clearSelection}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetAllFilters}
      />

      <DirectorioTable
        items={filteredPersonal}
        selectedIds={selectedIds}
        headerCheckboxRef={headerCheckboxRef}
        allVisibleSelected={allVisibleSelected}
        onToggleSelectAll={toggleSelectAll}
        onToggleSelectRow={toggleSelectRow}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetAllFilters}
        onView={setViewingPersonId}
        onEdit={handleOpenEdit}
        onToggleDisponibilidad={toggleDisponibilidad}
      />

      <ExportarPersonalModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        personal={personal}
        filteredPersonal={filteredPersonal}
        selectedIds={selectedIds}
        onClearSelection={clearSelection}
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
