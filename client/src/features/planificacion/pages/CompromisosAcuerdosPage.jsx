import { useMemo, useState } from 'react'
import { AlertTriangle, ClipboardPlus, FileDown } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { CollapsibleSummary } from '../../../components/ui/CollapsibleSummary'
import {
  ProgramScopeBar,
  ProgramScopeGrid,
} from '../../../components/ui/ProgramScopeSelector'
import { cn } from '../../../utils/cn'
import { CompromisoDetalleModal } from '../components/compromisos/CompromisoDetalleModal'
import { CompromisoFormModal } from '../components/compromisos/CompromisoFormModal'
import { CompromisosFiltersBar } from '../components/compromisos/CompromisosFiltersBar'
import { CompromisosTable } from '../components/compromisos/CompromisosTable'
import { ExportarPlanificacionModal } from '../components/shared/ExportarPlanificacionModal'
import { useCompromisosView } from '../hooks/useCompromisosView'
import { useCompromisos } from '../hooks/usePlanificacion'
import {
  PLANIFICACION_SCOPE_OPTIONS,
  buildPlanificacionScopeGroups,
  usePlanificacionProgramaScope,
} from '../hooks/usePlanificacionProgramaScope'
import {
  COMPROMISOS_EXPORT_COLUMNS,
  extractCompromisoExportValue,
} from '../utils/planificacionExportConfigs'

export function CompromisosAcuerdosPage() {
  const {
    compromisos,
    addCompromiso,
    updateCompromiso,
    actualizarSeguimientoCompromiso,
  } = useCompromisos()

  const {
    programaSeleccionado,
    programaLabel,
    programaBadge,
    seleccionarPrograma,
    limpiarPrograma,
  } = usePlanificacionProgramaScope()

  const view = useCompromisosView(compromisos, programaSeleccionado)

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [viewingId, setViewingId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const scopeGroups = useMemo(
    () => buildPlanificacionScopeGroups(view.countByPrograma, 'compromisos'),
    [view.countByPrograma],
  )

  if (!programaSeleccionado) {
    return (
      <ProgramScopeGrid
        title="Compromisos y Acuerdos"
        groups={scopeGroups}
        onSelect={seleccionarPrograma}
      />
    )
  }

  const viewingCompromiso = viewingId
    ? (compromisos.find((item) => item.id === viewingId) ?? null)
    : null
  const editingCompromiso = editingId
    ? (compromisos.find((item) => item.id === editingId) ?? null)
    : null

  const abiertosCount =
    view.summary.pendientes + view.summary.enProgreso + view.summary.vencidos

  const handleOpenCreate = () => {
    setEditingId(null)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (item) => {
    setEditingId(item.id)
    setIsFormOpen(true)
  }

  const handleSave = (payload) => {
    if (editingId) {
      updateCompromiso(editingId, payload)
    } else {
      addCompromiso(payload)
    }
    setIsFormOpen(false)
    setEditingId(null)
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Compromisos y Acuerdos
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={view.onlyPendientesOVencidos ? 'accent' : 'secondary'}
            size="md"
            onClick={() => view.setOnlyPendientesOVencidos((prev) => !prev)}
            aria-pressed={view.onlyPendientesOVencidos}
          >
            <AlertTriangle size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Activos / Vencidos</span>
            <span
              className={cn(
                'ml-0.5 rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
                view.onlyPendientesOVencidos
                  ? 'bg-on-accent/15 text-on-accent'
                  : 'bg-warning-bg text-warning',
              )}
            >
              {abiertosCount}
            </span>
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsExportOpen(true)}
            disabled={view.filteredCompromisos.length === 0}
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Reporte</span>
          </Button>

          <Button variant="primary" size="md" onClick={handleOpenCreate}>
            <ClipboardPlus size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Nuevo Compromiso</span>
          </Button>
        </div>
      </div>

      <ProgramScopeBar
        badgeLabel={programaBadge}
        selectedValue={programaSeleccionado}
        selectedLabel={programaLabel}
        options={PLANIFICACION_SCOPE_OPTIONS}
        onSelect={(prog) => {
          seleccionarPrograma(prog)
          view.resetFilters()
        }}
        onClear={() => {
          limpiarPrograma()
          view.resetFilters()
        }}
      />

      <CollapsibleSummary
        panelId="compromisos-resumen-panel"
        ariaLabel="Resumen de compromisos y acuerdos del programa"
        title={`Resumen de cumplimiento · ${programaLabel}`}
        isOpen={isSummaryOpen}
        onToggle={() => setIsSummaryOpen((prev) => !prev)}
        collapsedText={`Pendientes: ${view.summary.pendientes} · En progreso: ${view.summary.enProgreso} · Vencidos: ${view.summary.vencidos} · Cumplidos: ${view.summary.cumplidos} (${view.summary.tasaCumplimiento}%)`}
      >
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">Pendientes</p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-warning tabular-nums">
            {view.summary.pendientes}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">En Progreso</p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-info tabular-nums">
            {view.summary.enProgreso}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">Vencidos</p>
          <p
            className={cn(
              'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
              view.summary.vencidos > 0 ? 'text-danger' : 'text-ink',
            )}
          >
            {view.summary.vencidos}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Cumplidos ({view.summary.tasaCumplimiento}%)
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-success tabular-nums">
            {view.summary.cumplidos}{' '}
            <span className="text-xs font-normal text-ink-muted">
              de {view.summary.total}
            </span>
          </p>
        </div>
      </CollapsibleSummary>

      <CompromisosFiltersBar
        searchQuery={view.searchQuery}
        onSearchChange={view.setSearchQuery}
        origenFilter={view.origenFilter}
        onOrigenChange={view.setOrigenFilter}
        estadoFilter={view.estadoFilter}
        onEstadoChange={view.setEstadoFilter}
        filteredCount={view.filteredCompromisos.length}
        totalCount={view.programTotalCount}
        hasActiveFilters={view.hasActiveFilters}
        onReset={view.resetFilters}
      />

      <CompromisosTable
        compromisos={view.filteredCompromisos}
        hasActiveFilters={view.hasActiveFilters}
        onResetFilters={view.resetFilters}
        onView={(id) => setViewingId(id)}
        onEdit={handleOpenEdit}
      />

      {viewingCompromiso && (
        <CompromisoDetalleModal
          key={viewingCompromiso.id}
          compromiso={viewingCompromiso}
          onClose={() => setViewingId(null)}
          onEdit={(item) => {
            setViewingId(null)
            handleOpenEdit(item)
          }}
          onActualizarSeguimiento={actualizarSeguimientoCompromiso}
        />
      )}

      {isFormOpen && (
        <CompromisoFormModal
          key={editingId ?? `nuevo-compromiso-${programaSeleccionado}`}
          compromiso={editingCompromiso}
          defaultPrograma={programaSeleccionado}
          onClose={() => {
            setIsFormOpen(false)
            setEditingId(null)
          }}
          onSave={handleSave}
        />
      )}

      <ExportarPlanificacionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        title="Exportar Compromisos y Acuerdos"
        description={`Se exportarán ${view.filteredCompromisos.length} compromisos de ${programaLabel}.`}
        columnsConfig={COMPROMISOS_EXPORT_COLUMNS}
        registros={view.filteredCompromisos}
        extractValue={extractCompromisoExportValue}
        filePrefix="compromisos-acuerdos"
        sheetName="Compromisos y Acuerdos"
        printTitle={`Compromisos y Acuerdos — ${programaLabel}`}
        printSubtitle="UNEFA Núcleo Táchira · Control de Acuerdos y Evidencias"
      />
    </div>
  )
}
