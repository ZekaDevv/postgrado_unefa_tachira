import { useState } from 'react'
import { FileDown, Plus } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { CohorteFormModal } from '../components/periodos/CohorteFormModal'
import { CohortesTable } from '../components/periodos/CohortesTable'
import { ExportarOfertaModal } from '../components/periodos/ExportarOfertaModal'
import { OfertaAgrupadaView } from '../components/periodos/OfertaAgrupadaView'
import { OfertaFiltersBar } from '../components/periodos/OfertaFiltersBar'
import { OfertaTable } from '../components/periodos/OfertaTable'
import { PeriodoContextBar } from '../components/periodos/PeriodoContextBar'
import { PeriodoFormModal } from '../components/periodos/PeriodoFormModal'
import { PeriodoSummaryBar } from '../components/periodos/PeriodoSummaryBar'
import { PeriodosOfertaTabs } from '../components/periodos/PeriodosOfertaTabs'
import { SeccionDetalleModal } from '../components/periodos/SeccionDetalleModal'
import { SeccionFormModal } from '../components/periodos/SeccionFormModal'
import { useDocentesCatalogo } from '../hooks/useDocentesCatalogo'
import { usePeriodosOfertaView } from '../hooks/usePeriodosOfertaView'
import { useProgramacion } from '../hooks/useProgramacion'
import { useProgramasCatalogo } from '../hooks/useProgramasCatalogo'

export function PeriodosOfertaPage() {
  const {
    periodos,
    cohortes,
    secciones,
    savePeriodo,
    saveCohorte,
    saveSeccion,
    toggleSuspenderSeccion,
  } = useProgramacion()

  const { docentes, docentesById } = useDocentesCatalogo()
  const { programas } = useProgramasCatalogo()
  const view = usePeriodosOfertaView({
    periodos,
    cohortes,
    secciones,
    docentesById,
    programas,
  })
  const { cohortesView } = view

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [periodoModalState, setPeriodoModalState] = useState(null)
  const [cohorteModalState, setCohorteModalState] = useState(null)
  const [seccionModalState, setSeccionModalState] = useState(null)
  const [viewingSeccionId, setViewingSeccionId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const viewingSeccion = viewingSeccionId
    ? (view.seccionesPeriodo.find((item) => item.id === viewingSeccionId) ??
      null)
    : null

  const activeExportRegistros =
    view.activeTab === 'cohortes'
      ? cohortesView.filteredCohortes
      : view.filteredSecciones

  const handleOpenNewSeccion = (preselectedCohorteId = '') =>
    setSeccionModalState({ seccion: null, preselectedCohorteId })

  const handleOpenCohorte = (cohorte = null, preselectedProgramaId = '') =>
    setCohorteModalState({ cohorte, preselectedProgramaId })

  const handleEditCohorteById = (cohorteId) => {
    const target = view.cohortesPeriodo.find((c) => c.id === cohorteId)
    if (target) handleOpenCohorte(target)
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Períodos y Oferta
        </h1>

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

          {view.activeTab === 'cohortes' ? (
            <Button
              variant="primary"
              size="md"
              disabled={!view.selectedPeriodo}
              onClick={() => handleOpenCohorte()}
              className="shrink-0"
            >
              <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Habilitar Cohorte</span>
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              disabled={
                !view.selectedPeriodo || view.cohortesPeriodo.length === 0
              }
              onClick={() => handleOpenNewSeccion('')}
              className="shrink-0"
            >
              <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Nueva Sección</span>
            </Button>
          )}
        </div>
      </div>

      <PeriodoContextBar
        periodos={view.sortedPeriodos}
        selectedPeriodo={view.selectedPeriodo}
        onSelectPeriodo={view.handleSelectPeriodo}
        onEditPeriodo={(periodo) => setPeriodoModalState({ periodo })}
        onNewPeriodo={() => setPeriodoModalState({ periodo: null })}
      />

      <PeriodoSummaryBar
        kpis={view.kpis}
        isOpen={isSummaryOpen}
        onToggle={() => setIsSummaryOpen((prev) => !prev)}
      />

      <PeriodosOfertaTabs
        activeTab={view.activeTab}
        onSelectTab={view.setActiveTab}
        seccionesCount={view.seccionesPeriodo.length}
        cohortesCount={view.cohortesPeriodo.length}
      />

      {view.activeTab === 'oferta' && (
        <div
          id="panel-oferta"
          role="tabpanel"
          aria-labelledby="tab-oferta"
          className="space-y-4"
        >
          <OfertaFiltersBar
            programas={programas}
            cohortesPeriodo={view.cohortesDisponiblesParaFiltro}
            aulasOptions={view.aulasFilterOptions}
            filters={view.ofertaFilters}
            setters={view.ofertaSetters}
            alertasCount={view.kpis.alertasOfertaCount}
            ofertaViewMode={view.ofertaViewMode}
            onChangeViewMode={view.setOfertaViewMode}
            filteredCount={view.filteredSecciones.length}
            totalCount={view.seccionesPeriodo.length}
            hasActiveFilters={view.hasActiveFilters}
            onResetFilters={view.resetFilters}
          />

          {view.ofertaViewMode === 'agrupada' ? (
            <OfertaAgrupadaView
              grupos={view.ofertaAgrupada}
              totalPeriodoCount={view.seccionesPeriodo.length}
              hasActiveFilters={view.hasActiveFilters}
              onResetFilters={view.resetFilters}
              onCreateSeccion={handleOpenNewSeccion}
              onEditCohorte={(cohorte) => handleOpenCohorte(cohorte)}
              onView={setViewingSeccionId}
              onEdit={(sec) =>
                setSeccionModalState({ seccion: sec, preselectedCohorteId: '' })
              }
              onToggleSuspender={toggleSuspenderSeccion}
            />
          ) : (
            <OfertaTable
              items={view.filteredSecciones}
              totalPeriodoCount={view.seccionesPeriodo.length}
              hasActiveFilters={view.hasActiveFilters}
              onResetFilters={view.resetFilters}
              onCreateSeccion={() => handleOpenNewSeccion('')}
              onView={setViewingSeccionId}
              onEdit={(sec) =>
                setSeccionModalState({ seccion: sec, preselectedCohorteId: '' })
              }
              onEditCohorteById={handleEditCohorteById}
              onToggleSuspender={toggleSuspenderSeccion}
            />
          )}
        </div>
      )}

      {view.activeTab === 'cohortes' && view.selectedPeriodo && (
        <div
          id="panel-cohortes"
          role="tabpanel"
          aria-labelledby="tab-cohortes"
        >
          <CohortesTable
            programas={programas}
            cohortesView={cohortesView}
            totalCount={view.cohortesPeriodo.length}
            onCreateCohorte={(progId) => handleOpenCohorte(null, progId || '')}
            onEditCohorte={(cohorte) => handleOpenCohorte(cohorte)}
            onVerOfertaCohorte={view.verOfertaDeCohorte}
            onOfertarSeccionParaCohorte={(cohId) => handleOpenNewSeccion(cohId)}
          />
        </div>
      )}

      {periodoModalState && (
        <PeriodoFormModal
          key={periodoModalState.periodo?.id ?? 'nuevo-periodo'}
          periodo={periodoModalState.periodo}
          periodos={periodos}
          onClose={() => setPeriodoModalState(null)}
          onSave={(form, editingId) => {
            const saved = savePeriodo(form, editingId)
            if (saved) view.handleSelectPeriodo(saved.id)
            setPeriodoModalState(null)
          }}
        />
      )}

      {cohorteModalState && view.selectedPeriodo && (
        <CohorteFormModal
          key={
            cohorteModalState.cohorte?.id ??
            `nueva-coh-${cohorteModalState.preselectedProgramaId || 'default'}`
          }
          cohorte={cohorteModalState.cohorte}
          preselectedProgramaId={cohorteModalState.preselectedProgramaId}
          programas={programas}
          cohortes={cohortes}
          periodo={view.selectedPeriodo}
          seccionesCount={cohorteModalState.cohorte?._seccionesCount ?? 0}
          onClose={() => setCohorteModalState(null)}
          onSave={(form, periodoId, editingId) => {
            saveCohorte(form, periodoId, editingId)
            setCohorteModalState(null)
          }}
        />
      )}

      {seccionModalState && view.selectedPeriodo && (
        <SeccionFormModal
          key={
            seccionModalState.seccion?.id ??
            `nueva-sec-${seccionModalState.preselectedCohorteId || 'default'}`
          }
          seccion={seccionModalState.seccion}
          preselectedCohorteId={seccionModalState.preselectedCohorteId}
          periodo={view.selectedPeriodo}
          cohortesPeriodo={view.cohortesPeriodo}
          seccionesPeriodo={view.seccionesPeriodo}
          docentes={docentes}
          docentesById={docentesById}
          onClose={() => setSeccionModalState(null)}
          onSave={(form, meta, editingId) => {
            saveSeccion(form, meta, editingId)
            setSeccionModalState(null)
          }}
        />
      )}

      {viewingSeccion && (
        <SeccionDetalleModal
          key={viewingSeccion.id}
          seccion={viewingSeccion}
          onClose={() => setViewingSeccionId(null)}
          onEdit={(sec) => {
            setViewingSeccionId(null)
            setSeccionModalState({ seccion: sec, preselectedCohorteId: '' })
          }}
        />
      )}

      {isExportOpen && (
        <ExportarOfertaModal
          key={`${view.activeTab}-${view.selectedPeriodo?.id ?? 'none'}`}
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          mode={view.activeTab}
          periodoCodigo={view.selectedPeriodo?.codigo ?? ''}
          registros={activeExportRegistros}
        />
      )}
    </div>
  )
}
