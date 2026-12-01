import { useState } from 'react'
import {
  BookOpen,
  CalendarRange,
  FileDown,
  ListChecks,
  Plus,
} from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { EstadoProcesoModal } from '../components/programas/EstadoProcesoModal'
import { EstadosProcesoGrid } from '../components/programas/EstadosProcesoGrid'
import { PeriodoFormModal } from '../components/programas/PeriodoFormModal'
import { PeriodosTable } from '../components/programas/PeriodosTable'
import { ProgramaFormModal } from '../components/programas/ProgramaFormModal'
import { ProgramasCatalogosSummary } from '../components/programas/ProgramasCatalogosSummary'
import { ProgramasFiltersBar } from '../components/programas/ProgramasFiltersBar'
import { ProgramasTable } from '../components/programas/ProgramasTable'
import { ExportarAdministracionModal } from '../components/shared/ExportarAdministracionModal'
import { SectionTabs } from '../components/shared/SectionTabs'
import { useCatalogosAdmin } from '../hooks/useCatalogosAdmin'
import { useProgramasCatalogosView } from '../hooks/useProgramasCatalogosView'
import {
  PROGRAMAS_EXPORT_COLUMNS,
  extractProgramaExportValue,
} from '../utils/administracionExportConfigs'

export function ProgramasCatalogosPage() {
  const {
    programas,
    periodos,
    estadosProceso,
    addPrograma,
    updatePrograma,
    toggleProgramaEstado,
    addPeriodo,
    updatePeriodo,
    updateEstadoProceso,
  } = useCatalogosAdmin()

  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    nivelFilter,
    setNivelFilter,
    estadoFilter,
    setEstadoFilter,
    filteredProgramas,
    filteredPeriodos,
    summary,
    hasActiveFilters,
    resetFilters,
  } = useProgramasCatalogosView(programas, periodos, estadosProceso)

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [isProgramaFormOpen, setIsProgramaFormOpen] = useState(false)
  const [editingProgramaId, setEditingProgramaId] = useState(null)
  const [isPeriodoFormOpen, setIsPeriodoFormOpen] = useState(false)
  const [editingPeriodoId, setEditingPeriodoId] = useState(null)
  const [editingProcesoId, setEditingProcesoId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const editingPrograma = editingProgramaId
    ? (programas.find((p) => p.id === editingProgramaId) ?? null)
    : null
  const editingPeriodo = editingPeriodoId
    ? (periodos.find((p) => p.id === editingPeriodoId) ?? null)
    : null
  const editingProceso = editingProcesoId
    ? (estadosProceso.find((p) => p.id === editingProcesoId) ?? null)
    : null

  const tabs = [
    {
      id: 'programas',
      label: 'Programas',
      icon: BookOpen,
      count: programas.length,
    },
    {
      id: 'periodos',
      label: 'Períodos y Cohortes',
      icon: CalendarRange,
      count: periodos.length,
    },
    {
      id: 'estados',
      label: 'Estados de Proceso',
      icon: ListChecks,
      count: estadosProceso.length,
    },
  ]

  const handleOpenNew = () => {
    if (activeTab === 'periodos') {
      setEditingPeriodoId(null)
      setIsPeriodoFormOpen(true)
    } else {
      setEditingProgramaId(null)
      setIsProgramaFormOpen(true)
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Programas y Catálogos
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          {activeTab === 'programas' && (
            <Button
              variant="secondary"
              size="md"
              onClick={() => setIsExportOpen(true)}
              disabled={filteredProgramas.length === 0}
              className="shrink-0"
            >
              <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Exportar Catálogo</span>
            </Button>
          )}

          {activeTab !== 'estados' && (
            <Button
              variant="primary"
              size="md"
              onClick={handleOpenNew}
              className="shrink-0"
            >
              <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {activeTab === 'periodos'
                  ? 'Registrar Período'
                  : 'Registrar Programa'}
              </span>
            </Button>
          )}
        </div>
      </div>

      <ProgramasCatalogosSummary
        summary={summary}
        isOpen={isSummaryOpen}
        onToggle={() => setIsSummaryOpen((prev) => !prev)}
      />

      <SectionTabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(tab) => {
          setActiveTab(tab)
          resetFilters()
        }}
        ariaLabel="Secciones de programas y catálogos"
      />

      {activeTab !== 'estados' && (
        <ProgramasFiltersBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          nivelFilter={nivelFilter}
          onNivelChange={setNivelFilter}
          estadoFilter={estadoFilter}
          onEstadoChange={setEstadoFilter}
          filteredCount={
            activeTab === 'programas'
              ? filteredProgramas.length
              : filteredPeriodos.length
          }
          totalCount={
            activeTab === 'programas' ? programas.length : periodos.length
          }
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
          showCatalogSelects={activeTab === 'programas'}
        />
      )}

      {activeTab === 'programas' && (
        <ProgramasTable
          items={filteredProgramas}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
          onEdit={(item) => {
            setEditingProgramaId(item.id)
            setIsProgramaFormOpen(true)
          }}
          onToggleEstado={toggleProgramaEstado}
        />
      )}

      {activeTab === 'periodos' && (
        <PeriodosTable
          items={filteredPeriodos}
          onEdit={(item) => {
            setEditingPeriodoId(item.id)
            setIsPeriodoFormOpen(true)
          }}
        />
      )}

      {activeTab === 'estados' && (
        <EstadosProcesoGrid
          items={estadosProceso}
          onConfigure={(item) => setEditingProcesoId(item.id)}
        />
      )}

      {isProgramaFormOpen && (
        <ProgramaFormModal
          key={editingProgramaId ?? 'nuevo-programa'}
          programa={editingPrograma}
          existingProgramas={programas}
          onClose={() => {
            setIsProgramaFormOpen(false)
            setEditingProgramaId(null)
          }}
          onSave={(payload) => {
            if (editingProgramaId) {
              updatePrograma(editingProgramaId, payload)
            } else {
              addPrograma(payload)
            }
            setIsProgramaFormOpen(false)
            setEditingProgramaId(null)
          }}
        />
      )}

      {isPeriodoFormOpen && (
        <PeriodoFormModal
          key={editingPeriodoId ?? 'nuevo-periodo'}
          periodo={editingPeriodo}
          existingPeriodos={periodos}
          onClose={() => {
            setIsPeriodoFormOpen(false)
            setEditingPeriodoId(null)
          }}
          onSave={(payload) => {
            if (editingPeriodoId) {
              updatePeriodo(editingPeriodoId, payload)
            } else {
              addPeriodo(payload)
            }
            setIsPeriodoFormOpen(false)
            setEditingPeriodoId(null)
          }}
        />
      )}

      {editingProceso && (
        <EstadoProcesoModal
          key={editingProceso.id}
          proceso={editingProceso}
          onClose={() => setEditingProcesoId(null)}
          onSave={(payload) => {
            updateEstadoProceso(editingProceso.id, payload)
            setEditingProcesoId(null)
          }}
        />
      )}

      <ExportarAdministracionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        title="Exportar Catálogo de Programas"
        description={`${filteredProgramas.length} programas seleccionados según filtros actuales.`}
        columnsConfig={PROGRAMAS_EXPORT_COLUMNS}
        registros={filteredProgramas}
        extractValue={extractProgramaExportValue}
        filePrefix="catalogo-programas-unefa"
        sheetName="Programas"
        printTitle="Catálogo Oficial de Programas de Postgrado"
        printSubtitle="UNEFA Núcleo Táchira · Área de Postgrado"
      />
    </div>
  )
}
