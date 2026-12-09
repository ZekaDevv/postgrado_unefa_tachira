import { useMemo, useState } from 'react'
import { CalendarDays, CalendarPlus, FileDown, List } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { CollapsibleSummary } from '../../../components/ui/CollapsibleSummary'
import {
  ProgramScopeBar,
  ProgramScopeGrid,
} from '../../../components/ui/ProgramScopeSelector'
import { cn } from '../../../utils/cn'
import { ActividadDetalleModal } from '../components/calendario/ActividadDetalleModal'
import { ActividadFormModal } from '../components/calendario/ActividadFormModal'
import { CalendarioAgendaTable } from '../components/calendario/CalendarioAgendaTable'
import { CalendarioFiltersBar } from '../components/calendario/CalendarioFiltersBar'
import { CalendarioMonthGrid } from '../components/calendario/CalendarioMonthGrid'
import { ExportarPlanificacionModal } from '../components/shared/ExportarPlanificacionModal'
import { useCalendarioView } from '../hooks/useCalendarioView'
import { useCalendarioMaestro } from '../hooks/usePlanificacion'
import {
  PLANIFICACION_SCOPE_OPTIONS,
  buildPlanificacionScopeGroups,
  usePlanificacionProgramaScope,
} from '../hooks/usePlanificacionProgramaScope'
import {
  CALENDARIO_EXPORT_COLUMNS,
  extractCalendarioExportValue,
} from '../utils/planificacionExportConfigs'

export function CalendarioMaestroPage() {
  const { actividades, addActividad, updateActividad, cambiarEstadoActividad } =
    useCalendarioMaestro()
  const {
    programaSeleccionado,
    programaLabel,
    programaBadge,
    seleccionarPrograma,
    limpiarPrograma,
  } = usePlanificacionProgramaScope()

  const view = useCalendarioView(actividades, programaSeleccionado)

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [viewingId, setViewingId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const scopeGroups = useMemo(
    () => buildPlanificacionScopeGroups(view.countByPrograma, 'actividades'),
    [view.countByPrograma],
  )

  if (!programaSeleccionado) {
    return (
      <ProgramScopeGrid
        title="Calendario Maestro"
        groups={scopeGroups}
        onSelect={seleccionarPrograma}
      />
    )
  }

  const viewingActividad = viewingId
    ? (actividades.find((item) => item.id === viewingId) ?? null)
    : null
  const editingActividad = editingId
    ? (actividades.find((item) => item.id === editingId) ?? null)
    : null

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
      updateActividad(editingId, payload)
    } else {
      addActividad(payload)
    }
    setIsFormOpen(false)
    setEditingId(null)
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Calendario Maestro
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Modo de visualización del calendario"
            className="inline-flex rounded-[var(--radius-md)] border border-edge bg-surface p-0.5 shadow-xs"
          >
            <button
              type="button"
              onClick={() => view.setViewMode('agenda')}
              aria-pressed={view.viewMode === 'agenda'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-xs font-medium transition-colors',
                view.viewMode === 'agenda'
                  ? 'bg-brand text-on-brand'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
              )}
            >
              <List size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Agenda</span>
            </button>
            <button
              type="button"
              onClick={() => view.setViewMode('mes')}
              aria-pressed={view.viewMode === 'mes'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-xs font-medium transition-colors',
                view.viewMode === 'mes'
                  ? 'bg-brand text-on-brand'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
              )}
            >
              <CalendarDays size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Mensual</span>
            </button>
          </div>

          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsExportOpen(true)}
            disabled={view.filteredActividades.length === 0}
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Reporte</span>
          </Button>

          <Button variant="primary" size="md" onClick={handleOpenCreate}>
            <CalendarPlus size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Nueva Actividad</span>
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
        panelId="calendario-resumen-panel"
        ariaLabel="Resumen del calendario maestro del programa"
        title={`Resumen de planificación · ${programaLabel}`}
        isOpen={isSummaryOpen}
        onToggle={() => setIsSummaryOpen((prev) => !prev)}
        collapsedText={`Total: ${view.summary.total} · Próximos 7 días: ${view.summary.proximas7Dias} · Vencidas: ${view.summary.vencidas} · Cumplidas: ${view.summary.cumplidas}`}
      >
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Actividades Programadas
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
            {view.summary.total}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Próximos 7 Días
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-info tabular-nums">
            {view.summary.proximas7Dias}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">Vencidas</p>
          <p
            className={cn(
              'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
              view.summary.vencidas > 0 ? 'text-danger' : 'text-ink',
            )}
          >
            {view.summary.vencidas}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">Cumplidas</p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-success tabular-nums">
            {view.summary.cumplidas}
          </p>
        </div>
      </CollapsibleSummary>

      <CalendarioFiltersBar
        searchQuery={view.searchQuery}
        onSearchChange={view.setSearchQuery}
        categoriaFilter={view.categoriaFilter}
        onCategoriaChange={view.setCategoriaFilter}
        periodoFilter={view.periodoFilter}
        onPeriodoChange={view.setPeriodoFilter}
        estadoFilter={view.estadoFilter}
        onEstadoChange={view.setEstadoFilter}
        filteredCount={view.filteredActividades.length}
        totalCount={view.programTotalCount}
        hasActiveFilters={view.hasActiveFilters}
        onReset={view.resetFilters}
      />

      {view.viewMode === 'agenda' ? (
        <CalendarioAgendaTable
          actividades={view.filteredActividades}
          hasActiveFilters={view.hasActiveFilters}
          onResetFilters={view.resetFilters}
          onView={(id) => setViewingId(id)}
          onEdit={handleOpenEdit}
        />
      ) : (
        <CalendarioMonthGrid
          year={view.currentMonth.year}
          month={view.currentMonth.month}
          actividades={view.filteredActividades}
          onPrevMonth={view.goPrevMonth}
          onNextMonth={view.goNextMonth}
          onToday={view.goCurrentMonth}
          onSelectActividad={(id) => setViewingId(id)}
        />
      )}

      {viewingActividad && (
        <ActividadDetalleModal
          key={viewingActividad.id}
          actividad={viewingActividad}
          onClose={() => setViewingId(null)}
          onEdit={(item) => {
            setViewingId(null)
            handleOpenEdit(item)
          }}
          onCambiarEstado={cambiarEstadoActividad}
        />
      )}

      {isFormOpen && (
        <ActividadFormModal
          key={editingId ?? `nueva-actividad-${programaSeleccionado}`}
          actividad={editingActividad}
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
        title="Exportar Calendario Maestro"
        description={`Se exportarán ${view.filteredActividades.length} actividades de ${programaLabel}.`}
        columnsConfig={CALENDARIO_EXPORT_COLUMNS}
        registros={view.filteredActividades}
        extractValue={extractCalendarioExportValue}
        filePrefix="calendario-maestro"
        sheetName="Calendario Maestro"
        printTitle={`Calendario Maestro — ${programaLabel}`}
        printSubtitle="UNEFA Núcleo Táchira · Programación de Actividades"
      />
    </div>
  )
}
