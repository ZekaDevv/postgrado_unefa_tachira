import { useMemo, useState } from 'react'
import { FileDown } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { CollapsibleSummary } from '../../../components/ui/CollapsibleSummary'
import {
  ProgramScopeBar,
  ProgramScopeGrid,
} from '../../../components/ui/ProgramScopeSelector'
import { cn } from '../../../utils/cn'
import { ExportarTrayectoriaModal } from '../components/trayectoria/ExportarTrayectoriaModal'
import { TrayectoriaDetalleModal } from '../components/trayectoria/TrayectoriaDetalleModal'
import { TrayectoriaFiltersBar } from '../components/trayectoria/TrayectoriaFiltersBar'
import { TrayectoriaFormModal } from '../components/trayectoria/TrayectoriaFormModal'
import { TrayectoriaTable } from '../components/trayectoria/TrayectoriaTable'
import {
  PROGRAMAS_SCOPE_OPTIONS,
  buildParticipantesProgramGroups,
  useParticipanteProgramaScope,
} from '../hooks/useParticipanteProgramaScope'
import { useParticipantes } from '../hooks/useParticipantes'
import { useTrayectoriaView } from '../hooks/useTrayectoriaView'

export function TrayectoriaAcademicaPage() {
  const { participantes, updateParticipante } = useParticipantes()

  const {
    programaSeleccionado,
    nivelPrograma,
    seleccionarPrograma,
    limpiarPrograma,
  } = useParticipanteProgramaScope()

  const {
    countByPrograma,
    programTotalCount,
    searchQuery,
    setSearchQuery,
    cohorteFilter,
    setCohorteFilter,
    condicionFilter,
    setCondicionFilter,
    summary,
    filteredCursantes,
    hasActiveFilters,
    resetFilters,
  } = useTrayectoriaView(participantes, programaSeleccionado)

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [viewingId, setViewingId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const programGroups = useMemo(
    () => buildParticipantesProgramGroups(countByPrograma, 'cursantes'),
    [countByPrograma],
  )

  if (!programaSeleccionado) {
    return (
      <ProgramScopeGrid
        title="Trayectoria Académica"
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

  const handleSaveTrayectoria = (id, updatedData) => {
    updateParticipante(id, updatedData)
    setEditingId(null)
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Trayectoria Académica
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsExportOpen(true)}
            disabled={filteredCursantes.length === 0}
            className="shrink-0"
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Reporte</span>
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
        }}
        onClear={() => {
          limpiarPrograma()
          resetFilters()
        }}
      />

      <CollapsibleSummary
        panelId="trayectoria-resumen-panel"
        ariaLabel="Resumen estadístico de trayectoria académica del programa"
        title={`Resumen de prosecución · ${programaSeleccionado}`}
        collapsedText={`Cursantes: ${summary.total} · Activos: ${summary.activos} · En riesgo: ${summary.enRiesgo} · Idioma aprobado: ${summary.idiomaAprobado}`}
        isOpen={isSummaryOpen}
        onToggle={() => setIsSummaryOpen((prev) => !prev)}
      >
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Participantes en el Programa
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
            {summary.total}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Activos / Solo Tesis
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
            {summary.activos}{' '}
            <span className="text-xs font-normal text-ink-muted">
              ({summary.soloTesis} solo tesis)
            </span>
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            En Riesgo / Suspendidos
          </p>
          <p
            className={cn(
              'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
              summary.enRiesgo > 0 ? 'text-danger' : 'text-ink',
            )}
          >
            {summary.enRiesgo}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Idioma Aprobado
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-success tabular-nums">
            {summary.idiomaAprobado}
          </p>
        </div>
      </CollapsibleSummary>

      <TrayectoriaFiltersBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cohorteFilter={cohorteFilter}
        onCohorteChange={setCohorteFilter}
        condicionFilter={condicionFilter}
        onCondicionChange={setCondicionFilter}
        filteredCount={filteredCursantes.length}
        totalCount={programTotalCount}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
      />

      <TrayectoriaTable
        items={filteredCursantes}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        onView={setViewingId}
        onEdit={setEditingId}
      />

      <TrayectoriaDetalleModal
        participante={viewingParticipante}
        onClose={() => setViewingId(null)}
        onEdit={(person) => {
          setViewingId(null)
          setEditingId(person.id)
        }}
      />

      {editingParticipante && (
        <TrayectoriaFormModal
          key={editingParticipante.id}
          participante={editingParticipante}
          onClose={() => setEditingId(null)}
          onSave={handleSaveTrayectoria}
        />
      )}

      <ExportarTrayectoriaModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        registros={filteredCursantes}
      />
    </div>
  )
}
