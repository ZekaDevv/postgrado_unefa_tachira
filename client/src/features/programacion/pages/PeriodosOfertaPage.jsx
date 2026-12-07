import { useState } from 'react'
import { CohorteFormModal } from '../components/periodos/CohorteFormModal'
import { CohortesTable } from '../components/periodos/CohortesTable'
import { ExportarOfertaModal } from '../components/periodos/ExportarOfertaModal'
import { OfertaFiltersBar } from '../components/periodos/OfertaFiltersBar'
import { OfertaTable } from '../components/periodos/OfertaTable'
import { PeriodoContextBar } from '../components/periodos/PeriodoContextBar'
import { PeriodoFormModal } from '../components/periodos/PeriodoFormModal'
import { PeriodosOfertaTabs } from '../components/periodos/PeriodosOfertaTabs'
import { ProgramaActivoBar } from '../components/periodos/ProgramaActivoBar'
import { ProgramaOfertaSelector } from '../components/periodos/ProgramaOfertaSelector'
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

  const [periodoModalState, setPeriodoModalState] = useState(null)
  const [cohorteModalState, setCohorteModalState] = useState(null)
  const [seccionModalState, setSeccionModalState] = useState(null)
  const [viewingSeccionId, setViewingSeccionId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const viewingSeccion = viewingSeccionId
    ? (view.seccionesPrograma.find((item) => item.id === viewingSeccionId) ??
      null)
    : null

  const activeExportRegistros = view.selectedPrograma
    ? view.activeTab === 'cohortes'
      ? view.cohortesPrograma
      : view.filteredSecciones
    : view.seccionesPeriodo

  const handleOpenNewSeccion = (preselectedCohorteId = '') =>
    setSeccionModalState({ seccion: null, preselectedCohorteId })

  const handleOpenCohorte = (cohorte = null) =>
    setCohorteModalState({
      cohorte,
      preselectedProgramaId: view.selectedProgramaId || '',
    })

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-5">
      <header className="border-b border-edge pb-4">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Períodos y Oferta
        </h1>
      </header>

      <PeriodoContextBar
        periodos={view.sortedPeriodos}
        selectedPeriodo={view.selectedPeriodo}
        onSelectPeriodo={view.handleSelectPeriodo}
        onEditPeriodo={(periodo) => setPeriodoModalState({ periodo })}
        onNewPeriodo={() => setPeriodoModalState({ periodo: null })}
        onExportReport={() => setIsExportOpen(true)}
        canExport={activeExportRegistros.length > 0}
      />

      {!view.selectedPrograma ? (
        <ProgramaOfertaSelector
          programasResumen={view.programasResumenCards}
          onSelectPrograma={view.handleSelectPrograma}
        />
      ) : (
        <div className="space-y-4">
          <ProgramaActivoBar
            programa={view.selectedPrograma}
            onCambiarPrograma={view.handleClearPrograma}
            onNuevaSeccion={() => handleOpenNewSeccion('')}
            canCreateSeccion={
              Boolean(view.selectedPeriodo) &&
              view.cohortesPrograma.length > 0
            }
          />

          <PeriodosOfertaTabs
            activeTab={view.activeTab}
            onSelectTab={view.setActiveTab}
            seccionesCount={view.seccionesPrograma.length}
            cohortesCount={view.cohortesPrograma.length}
          />

          {view.activeTab === 'oferta' && (
            <div
              id="panel-oferta"
              role="tabpanel"
              aria-labelledby="tab-oferta"
              className="space-y-4"
            >
              <OfertaFiltersBar
                cohortesPrograma={view.cohortesPrograma}
                filters={view.ofertaFilters}
                setters={view.ofertaSetters}
                alertasCount={view.alertasProgramaCount}
                hasActiveFilters={view.hasActiveFilters}
                onResetFilters={view.resetFilters}
              />

              <OfertaTable
                items={view.filteredSecciones}
                totalProgramaCount={view.seccionesPrograma.length}
                hasActiveFilters={view.hasActiveFilters}
                onResetFilters={view.resetFilters}
                onCreateSeccion={() => handleOpenNewSeccion('')}
                onView={setViewingSeccionId}
                onEdit={(sec) =>
                  setSeccionModalState({
                    seccion: sec,
                    preselectedCohorteId: '',
                  })
                }
                onToggleSuspender={toggleSuspenderSeccion}
              />
            </div>
          )}

          {view.activeTab === 'cohortes' && view.selectedPeriodo && (
            <div
              id="panel-cohortes"
              role="tabpanel"
              aria-labelledby="tab-cohortes"
            >
              <CohortesTable
                cohortes={view.cohortesPrograma}
                onCreateCohorte={() => handleOpenCohorte(null)}
                onEditCohorte={(cohorte) => handleOpenCohorte(cohorte)}
              />
            </div>
          )}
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
          cohortesPeriodo={
            view.cohortesPrograma.length > 0
              ? view.cohortesPrograma
              : view.cohortesPeriodo
          }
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
          mode={view.selectedPrograma ? view.activeTab : 'oferta'}
          periodoCodigo={view.selectedPeriodo?.codigo ?? ''}
          registros={activeExportRegistros}
        />
      )}
    </div>
  )
}
