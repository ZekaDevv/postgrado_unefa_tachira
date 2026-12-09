import { useState } from 'react'
import { FileDown, Plus } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { CatalogosSistemaSection } from '../components/programas/CatalogosSistemaSection'
import { EstadoProcesoModal } from '../components/programas/EstadoProcesoModal'
import { PeriodoFormModal } from '../components/programas/PeriodoFormModal'
import { ProgramaDetalleModal } from '../components/programas/ProgramaDetalleModal'
import { ProgramaFormModal } from '../components/programas/ProgramaFormModal'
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
    activeCatalogo,
    setActiveCatalogo,
    searchQuery,
    setSearchQuery,
    nivelFilter,
    setNivelFilter,
    estadoFilter,
    setEstadoFilter,
    filteredProgramas,
    filteredPeriodos,
    hasActiveFilters,
    resetFilters,
  } = useProgramasCatalogosView(programas, periodos)

  const [viewingProgramaId, setViewingProgramaId] = useState(null)
  const [isProgramaFormOpen, setIsProgramaFormOpen] = useState(false)
  const [editingProgramaId, setEditingProgramaId] = useState(null)
  const [isPeriodoFormOpen, setIsPeriodoFormOpen] = useState(false)
  const [editingPeriodoId, setEditingPeriodoId] = useState(null)
  const [editingProcesoId, setEditingProcesoId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const viewingPrograma = viewingProgramaId
    ? (programas.find((p) => p.id === viewingProgramaId) ?? null)
    : null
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
      label: 'Programas Académicos',
      count: programas.length,
    },
    {
      id: 'catalogos',
      label: 'Catálogos del Sistema',
      count: periodos.length + estadosProceso.length,
    },
  ]

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Programas y Catálogos
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          {activeTab === 'programas' && (
            <>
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
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setEditingProgramaId(null)
                  setIsProgramaFormOpen(true)
                }}
                className="shrink-0"
              >
                <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Nuevo Programa</span>
              </Button>
            </>
          )}

          {activeTab === 'catalogos' && activeCatalogo === 'periodos' && (
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setEditingPeriodoId(null)
                setIsPeriodoFormOpen(true)
              }}
              className="shrink-0"
            >
              <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Nuevo Período</span>
            </Button>
          )}
        </div>
      </div>

      <SectionTabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(tab) => {
          setActiveTab(tab)
          resetFilters()
        }}
        ariaLabel="Secciones de programas y catálogos"
      />

      {activeTab === 'programas' && (
        <div className="space-y-4">
          <ProgramasFiltersBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            nivelFilter={nivelFilter}
            onNivelChange={setNivelFilter}
            estadoFilter={estadoFilter}
            onEstadoChange={setEstadoFilter}
            filteredCount={filteredProgramas.length}
            totalCount={programas.length}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
            showCatalogSelects
          />

          <ProgramasTable
            items={filteredProgramas}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
            onView={setViewingProgramaId}
            onEdit={(item) => {
              setEditingProgramaId(item.id)
              setIsProgramaFormOpen(true)
            }}
            onToggleEstado={toggleProgramaEstado}
          />
        </div>
      )}

      {activeTab === 'catalogos' && (
        <CatalogosSistemaSection
          activeCatalogo={activeCatalogo}
          onSelectCatalogo={(id) => {
            setActiveCatalogo(id)
            resetFilters()
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          nivelFilter={nivelFilter}
          onNivelChange={setNivelFilter}
          estadoFilter={estadoFilter}
          onEstadoChange={setEstadoFilter}
          filteredPeriodos={filteredPeriodos}
          totalPeriodos={periodos.length}
          estadosProceso={estadosProceso}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
          onEditPeriodo={(item) => {
            setEditingPeriodoId(item.id)
            setIsPeriodoFormOpen(true)
          }}
          onConfigureProceso={(item) => setEditingProcesoId(item.id)}
        />
      )}

      <ProgramaDetalleModal
        programa={viewingPrograma}
        onClose={() => setViewingProgramaId(null)}
        onEdit={(item) => {
          setViewingProgramaId(null)
          setEditingProgramaId(item.id)
          setIsProgramaFormOpen(true)
        }}
      />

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
