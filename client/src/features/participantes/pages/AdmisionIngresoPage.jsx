import { useMemo, useState } from 'react'
import { ClipboardCheck, FileDown, UserPlus } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import {
  ProgramScopeBar,
  ProgramScopeGrid,
} from '../../../components/ui/ProgramScopeSelector'
import { cn } from '../../../utils/cn'
import { AdmisionDetalleModal } from '../components/admision/AdmisionDetalleModal'
import { AdmisionFiltersBar } from '../components/admision/AdmisionFiltersBar'
import { AdmisionFormModal } from '../components/admision/AdmisionFormModal'
import { AdmisionSummaryBar } from '../components/admision/AdmisionSummaryBar'
import { AdmisionTable } from '../components/admision/AdmisionTable'
import { ExportarAdmisionModal } from '../components/admision/ExportarAdmisionModal'
import { useAdmisionRowSelection } from '../hooks/useAdmisionRowSelection'
import { useAdmisionView } from '../hooks/useAdmisionView'
import {
  PROGRAMAS_SCOPE_OPTIONS,
  buildParticipantesProgramGroups,
  useParticipanteProgramaScope,
} from '../hooks/useParticipanteProgramaScope'
import { useParticipantes } from '../hooks/useParticipantes'

export function AdmisionIngresoPage() {
  const {
    participantes,
    addParticipante,
    updateParticipante,
    toggleRecaudoAdmision,
    cambiarEstadoAdmision,
  } = useParticipantes()

  const {
    programaSeleccionado,
    nivelPrograma,
    seleccionarPrograma,
    limpiarPrograma,
  } = useParticipanteProgramaScope()

  const {
    countByPrograma,
    programList,
    programTotalCount,
    searchQuery,
    setSearchQuery,
    estadoFilter,
    setEstadoFilter,
    origenFilter,
    setOrigenFilter,
    activeSummaryKey,
    toggleSummaryFilter,
    summary,
    filteredList,
    hasActiveFilters,
    resetFilters,
  } = useAdmisionView(participantes, programaSeleccionado)

  const {
    selectedIds,
    headerCheckboxRef,
    allVisibleSelected,
    toggleSelectAll,
    toggleSelectRow,
    clearSelection,
  } = useAdmisionRowSelection(filteredList)

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [viewingId, setViewingId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const programGroups = useMemo(
    () => buildParticipantesProgramGroups(countByPrograma, 'postulaciones'),
    [countByPrograma],
  )

  if (!programaSeleccionado) {
    return (
      <ProgramScopeGrid
        title="Admisión e Ingreso"
        groups={programGroups}
        onSelect={seleccionarPrograma}
      />
    )
  }

  const viewingParticipante = viewingId
    ? (participantes.find((item) => item.id === viewingId) ?? null)
    : null

  const editingParticipante = editingId
    ? (participantes.find((item) => item.id === editingId) ?? null)
    : null

  const isEnProcesoActive = activeSummaryKey === 'enProceso'

  const handleOpenCreate = () => {
    setEditingId(null)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (person) => {
    setEditingId(person.id)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingId(null)
  }

  const handleSaveForm = (payload) => {
    if (editingId) {
      updateParticipante(editingId, payload)
    } else {
      addParticipante(payload)
    }
    handleCloseForm()
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Admisión e Ingreso
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={isEnProcesoActive ? 'accent' : 'secondary'}
            size="md"
            onClick={() => toggleSummaryFilter('enProceso')}
            aria-pressed={isEnProcesoActive}
            className="shrink-0"
          >
            <ClipboardCheck size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>En Proceso</span>
            <span
              className={cn(
                'ml-0.5 rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
                isEnProcesoActive
                  ? 'bg-on-accent/15 text-on-accent'
                  : 'bg-info-bg text-info',
              )}
            >
              {summary.enProceso}
            </span>
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsExportOpen(true)}
            disabled={programList.length === 0}
            className="shrink-0"
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Listado</span>
            {selectedIds.length > 0 && (
              <span className="ml-1 rounded-[var(--radius-xs)] bg-accent-subtle px-1.5 py-0.5 font-mono text-xs font-semibold text-accent tabular-nums">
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
            <span>Registrar Aspirante</span>
          </Button>
        </div>
      </div>

      <ProgramScopeBar
        badgeLabel={nivelPrograma}
        selectedValue={programaSeleccionado}
        selectedLabel={programaSeleccionado}
        options={PROGRAMAS_SCOPE_OPTIONS}
        onSelect={(prog) => {
          seleccionarPrograma(prog)
          resetFilters()
          clearSelection()
        }}
        onClear={() => {
          limpiarPrograma()
          resetFilters()
          clearSelection()
        }}
      />

      <AdmisionSummaryBar
        programaSeleccionado={programaSeleccionado}
        summary={summary}
        activeSummaryKey={activeSummaryKey}
        onToggleFilter={toggleSummaryFilter}
        isOpen={isSummaryOpen}
        onToggleOpen={() => setIsSummaryOpen((prev) => !prev)}
      />

      <AdmisionFiltersBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        estadoFilter={estadoFilter}
        onEstadoChange={setEstadoFilter}
        origenFilter={origenFilter}
        onOrigenChange={setOrigenFilter}
        filteredCount={filteredList.length}
        totalCount={programTotalCount}
        selectedCount={selectedIds.length}
        onClearSelection={clearSelection}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
      />

      <AdmisionTable
        items={filteredList}
        selectedIds={selectedIds}
        headerCheckboxRef={headerCheckboxRef}
        allVisibleSelected={allVisibleSelected}
        onToggleSelectAll={toggleSelectAll}
        onToggleSelectRow={toggleSelectRow}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        onView={setViewingId}
        onEdit={handleOpenEdit}
      />

      <AdmisionDetalleModal
        participante={viewingParticipante}
        onClose={() => setViewingId(null)}
        onEdit={(person) => {
          setViewingId(null)
          handleOpenEdit(person)
        }}
        onToggleRecaudo={toggleRecaudoAdmision}
        onCambiarEstado={cambiarEstadoAdmision}
      />

      {isFormOpen && (
        <AdmisionFormModal
          key={editingId ?? `nuevo-aspirante-${programaSeleccionado}`}
          participante={editingParticipante}
          defaultPrograma={programaSeleccionado}
          onClose={handleCloseForm}
          onSave={handleSaveForm}
        />
      )}

      <ExportarAdmisionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        programaLabel={programaSeleccionado}
        allRegistros={programList}
        filteredRegistros={filteredList}
        selectedIds={selectedIds}
        onClearSelection={clearSelection}
      />
    </div>
  )
}
