import { useMemo, useState } from 'react'
import { FileDown, FilePlus2 } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { CollapsibleSummary } from '../../../components/ui/CollapsibleSummary'
import { cn } from '../../../utils/cn'
import { EgresoDetalleModal } from '../components/movimientos/EgresoDetalleModal'
import { EgresoFiltersBar } from '../components/movimientos/EgresoFiltersBar'
import { EgresoTable } from '../components/movimientos/EgresoTable'
import { ExportarMovimientosEgresoModal } from '../components/movimientos/ExportarMovimientosEgresoModal'
import { MovimientoDetalleModal } from '../components/movimientos/MovimientoDetalleModal'
import { MovimientoFormModal } from '../components/movimientos/MovimientoFormModal'
import { MovimientosFiltersBar } from '../components/movimientos/MovimientosFiltersBar'
import { MovimientosTable } from '../components/movimientos/MovimientosTable'
import { MovimientosTabs } from '../components/movimientos/MovimientosTabs'
import { useMovimientosEgresoView } from '../hooks/useMovimientosEgresoView'
import { useParticipantes } from '../hooks/useParticipantes'

export function MovimientosEgresoPage() {
  const {
    participantes,
    registrarMovimiento,
    resolverMovimiento,
    toggleRequisitoGrado,
    actualizarEgreso,
  } = useParticipantes()

  const {
    activeTab,
    setActiveTab,
    allMovimientos,
    summary,
    movSearch,
    setMovSearch,
    movTipoFilter,
    setMovTipoFilter,
    movEstadoFilter,
    setMovEstadoFilter,
    movProgramaFilter,
    setMovProgramaFilter,
    filteredMovimientos,
    hasMovFilters,
    resetMovFilters,
    egrSearch,
    setEgrSearch,
    egrProgramaFilter,
    setEgrProgramaFilter,
    egrModalidadFilter,
    setEgrModalidadFilter,
    mostrarTodosCursantes,
    setMostrarTodosCursantes,
    filteredEgreso,
    hasEgrFilters,
    resetEgrFilters,
  } = useMovimientosEgresoView(participantes)

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [isMovFormOpen, setIsMovFormOpen] = useState(false)
  const [viewingMovRef, setViewingMovRef] = useState(null)
  const [viewingEgresoId, setViewingEgresoId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const viewingMovimientoItem = useMemo(() => {
    if (!viewingMovRef) return null
    const participante = participantes.find(
      (p) => p.id === viewingMovRef.participanteId,
    )
    if (!participante) return null
    const movimiento = participante.movimientos.find(
      (m) => m.id === viewingMovRef.movimientoId,
    )
    if (!movimiento) return null
    return { participante, movimiento }
  }, [participantes, viewingMovRef])

  const viewingEgresoParticipante = viewingEgresoId
    ? (participantes.find((p) => p.id === viewingEgresoId) ?? null)
    : null

  const activeExportRegistros =
    activeTab === 'egreso' ? filteredEgreso : filteredMovimientos

  const handleSaveNuevoMovimiento = (participanteId, movimientoData) => {
    registrarMovimiento(participanteId, movimientoData)
    setIsMovFormOpen(false)
    setActiveTab('movimientos')
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Movimientos y Egreso
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsExportOpen(true)}
            disabled={activeExportRegistros.length === 0}
            className="shrink-0"
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Reporte</span>
          </Button>

          <Button
            variant="primary"
            size="md"
            onClick={() => setIsMovFormOpen(true)}
            className="shrink-0"
          >
            <FilePlus2 size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Registrar Movimiento</span>
          </Button>
        </div>
      </div>

      <CollapsibleSummary
        panelId="movimientos-resumen-panel"
        ariaLabel="Resumen de movimientos académicos y egreso"
        title="Resumen de movimientos y egreso"
        collapsedText={`Pendientes: ${summary.pendientes} · Resueltos: ${summary.resueltos} · Candidatos a grado: ${summary.candidatos} · Egresados: ${summary.egresados}`}
        isOpen={isSummaryOpen}
        onToggle={() => setIsSummaryOpen((prev) => !prev)}
      >
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Solicitudes Pendientes
          </p>
          <p
            className={cn(
              'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
              summary.pendientes > 0 ? 'text-warning' : 'text-ink',
            )}
          >
            {summary.pendientes}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Movimientos Resueltos
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
            {summary.resueltos}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Candidatos a Grado
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-info tabular-nums">
            {summary.candidatos}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Egresados Formalizados
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-success tabular-nums">
            {summary.egresados}
          </p>
        </div>
      </CollapsibleSummary>

      <MovimientosTabs
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        pendientesCount={summary.pendientes}
        egresoCount={summary.candidatos + summary.egresados}
      />

      {activeTab === 'movimientos' && (
        <div role="tabpanel" className="space-y-4">
          <MovimientosFiltersBar
            searchQuery={movSearch}
            onSearchChange={setMovSearch}
            tipoFilter={movTipoFilter}
            onTipoChange={setMovTipoFilter}
            programaFilter={movProgramaFilter}
            onProgramaChange={setMovProgramaFilter}
            estadoFilter={movEstadoFilter}
            onEstadoChange={setMovEstadoFilter}
            filteredCount={filteredMovimientos.length}
            totalCount={allMovimientos.length}
            hasActiveFilters={hasMovFilters}
            onResetFilters={resetMovFilters}
          />
          <MovimientosTable
            items={filteredMovimientos}
            onViewMovimiento={setViewingMovRef}
          />
        </div>
      )}

      {activeTab === 'egreso' && (
        <div role="tabpanel" className="space-y-4">
          <EgresoFiltersBar
            searchQuery={egrSearch}
            onSearchChange={setEgrSearch}
            programaFilter={egrProgramaFilter}
            onProgramaChange={setEgrProgramaFilter}
            modalidadFilter={egrModalidadFilter}
            onModalidadChange={setEgrModalidadFilter}
            mostrarTodosCursantes={mostrarTodosCursantes}
            onToggleTodosCursantes={setMostrarTodosCursantes}
            filteredCount={filteredEgreso.length}
            hasActiveFilters={hasEgrFilters}
            onResetFilters={resetEgrFilters}
          />
          <EgresoTable
            items={filteredEgreso}
            onVerifyEgreso={setViewingEgresoId}
          />
        </div>
      )}

      {isMovFormOpen && (
        <MovimientoFormModal
          participantes={participantes}
          onClose={() => setIsMovFormOpen(false)}
          onSave={handleSaveNuevoMovimiento}
        />
      )}

      {viewingMovimientoItem && (
        <MovimientoDetalleModal
          key={`${viewingMovimientoItem.participante.id}-${viewingMovimientoItem.movimiento.id}`}
          item={viewingMovimientoItem}
          onClose={() => setViewingMovRef(null)}
          onResolver={resolverMovimiento}
        />
      )}

      {viewingEgresoParticipante && (
        <EgresoDetalleModal
          key={viewingEgresoParticipante.id}
          participante={viewingEgresoParticipante}
          onClose={() => setViewingEgresoId(null)}
          onToggleRequisito={toggleRequisitoGrado}
          onActualizarEgreso={actualizarEgreso}
        />
      )}

      {isExportOpen && (
        <ExportarMovimientosEgresoModal
          key={activeTab}
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          mode={activeTab}
          registros={activeExportRegistros}
        />
      )}
    </div>
  )
}
