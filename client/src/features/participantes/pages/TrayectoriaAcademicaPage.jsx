import { useState } from 'react'
import { AlertTriangle, FileDown } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { CollapsibleSummary } from '../../../components/ui/CollapsibleSummary'
import { cn } from '../../../utils/cn'
import { ExportarTrayectoriaModal } from '../components/trayectoria/ExportarTrayectoriaModal'
import { TrayectoriaDetalleModal } from '../components/trayectoria/TrayectoriaDetalleModal'
import { TrayectoriaFiltersBar } from '../components/trayectoria/TrayectoriaFiltersBar'
import { TrayectoriaFormModal } from '../components/trayectoria/TrayectoriaFormModal'
import { TrayectoriaTable } from '../components/trayectoria/TrayectoriaTable'
import { useParticipantes } from '../hooks/useParticipantes'
import { useTrayectoriaView } from '../hooks/useTrayectoriaView'

export function TrayectoriaAcademicaPage() {
  const { participantes, updateParticipante } = useParticipantes()

  const {
    cursantes,
    searchQuery,
    setSearchQuery,
    programaFilter,
    setProgramaFilter,
    cohorteFilter,
    setCohorteFilter,
    condicionFilter,
    setCondicionFilter,
    onlyAlerts,
    setOnlyAlerts,
    summary,
    filteredCursantes,
    hasActiveFilters,
    resetFilters,
  } = useTrayectoriaView(participantes)

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [viewingId, setViewingId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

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
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Trayectoria Académica
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={onlyAlerts ? 'accent' : 'secondary'}
            size="md"
            onClick={() => setOnlyAlerts((prev) => !prev)}
            aria-pressed={onlyAlerts}
            className="shrink-0"
          >
            <AlertTriangle size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Alertas Académicas</span>
            <span
              className={cn(
                'ml-0.5 rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
                onlyAlerts
                  ? 'bg-on-accent/15 text-on-accent'
                  : 'bg-warning-bg text-warning',
              )}
            >
              {summary.conAlertas}
            </span>
          </Button>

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

      <CollapsibleSummary
        panelId="trayectoria-resumen-panel"
        ariaLabel="Resumen estadístico de trayectoria académica"
        title="Resumen de prosecución"
        collapsedText={`Cursantes: ${summary.total} · Activos: ${summary.activos} · En riesgo: ${summary.enRiesgo} · Alertas: ${summary.conAlertas}`}
        isOpen={isSummaryOpen}
        onToggle={() => setIsSummaryOpen((prev) => !prev)}
      >
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Participantes con Trayectoria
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
            Casos con Alertas Activas
          </p>
          <p
            className={cn(
              'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
              summary.conAlertas > 0 ? 'text-warning' : 'text-ink',
            )}
          >
            {summary.conAlertas}
          </p>
        </div>
      </CollapsibleSummary>

      <TrayectoriaFiltersBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        programaFilter={programaFilter}
        onProgramaChange={setProgramaFilter}
        cohorteFilter={cohorteFilter}
        onCohorteChange={setCohorteFilter}
        condicionFilter={condicionFilter}
        onCondicionChange={setCondicionFilter}
        filteredCount={filteredCursantes.length}
        totalCount={cursantes.length}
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
