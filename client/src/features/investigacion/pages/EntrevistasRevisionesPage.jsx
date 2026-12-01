import { useState } from 'react'
import { Button } from '../../../components/ui/Button'
import { EntrevistaPrivadaModal } from '../components/entrevistas/EntrevistaPrivadaModal'
import { EntrevistasFiltros } from '../components/entrevistas/EntrevistasFiltros'
import { EntrevistasTabla } from '../components/entrevistas/EntrevistasTabla'
import { JuradoFormModal } from '../components/entrevistas/JuradoFormModal'
import { RevisionProyectoModal } from '../components/entrevistas/RevisionProyectoModal'
import { ExpedienteDetalleModal } from '../components/shared/ExpedienteDetalleModal'
import { ExportarInvestigacionModal } from '../components/shared/ExportarInvestigacionModal'
import { useEntrevistasRevisionesView } from '../hooks/useEntrevistasRevisionesView'
import { useInvestigacion } from '../hooks/useInvestigacion'

export function EntrevistasRevisionesPage() {
  const {
    expedientes,
    asignarJurado,
    registrarDictamenRevision,
    guardarActaEntrevistaPrivada,
  } = useInvestigacion()

  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    programaFilter,
    setProgramaFilter,
    tabCounts,
    filteredList,
    hasActiveFilters,
    resetFilters,
  } = useEntrevistasRevisionesView(expedientes)

  const [viewingId, setViewingId] = useState(null)
  const [juradoTargetId, setJuradoTargetId] = useState(null)
  const [revisionTargetId, setRevisionTargetId] = useState(null)
  const [entrevistaTargetId, setEntrevistaTargetId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const viewingExpediente = viewingId
    ? (expedientes.find((item) => item.id === viewingId) ?? null)
    : null
  const juradoTarget = juradoTargetId
    ? (expedientes.find((item) => item.id === juradoTargetId) ?? null)
    : null
  const revisionTarget = revisionTargetId
    ? (expedientes.find((item) => item.id === revisionTargetId) ?? null)
    : null
  const entrevistaTarget = entrevistaTargetId
    ? (expedientes.find((item) => item.id === entrevistaTargetId) ?? null)
    : null

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Entrevistas y Revisiones
        </h1>
        <Button
          type="button"
          variant="secondary"
          size="md"
          disabled={filteredList.length === 0}
          onClick={() => setIsExportOpen(true)}
        >
          Exportar Listado
        </Button>
      </div>

      <EntrevistasFiltros
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabCounts={tabCounts}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        programaFilter={programaFilter}
        onProgramaChange={setProgramaFilter}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
      />

      <EntrevistasTabla
        items={filteredList}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        onView={setViewingId}
        onDesignarJurado={(item) => setJuradoTargetId(item.id)}
        onRegistrarDictamen={(item) => setRevisionTargetId(item.id)}
        onEntrevistaPrivada={(item) => setEntrevistaTargetId(item.id)}
      />

      <ExpedienteDetalleModal
        expediente={viewingExpediente}
        onClose={() => setViewingId(null)}
      />

      {juradoTarget && (
        <JuradoFormModal
          key={juradoTarget.id}
          expediente={juradoTarget}
          onClose={() => setJuradoTargetId(null)}
          onConfirm={(id, payload) => {
            asignarJurado(id, payload)
            setJuradoTargetId(null)
          }}
        />
      )}

      {revisionTarget && (
        <RevisionProyectoModal
          key={revisionTarget.id}
          expediente={revisionTarget}
          onClose={() => setRevisionTargetId(null)}
          onConfirm={(id, payload) => {
            registrarDictamenRevision(id, payload)
            setRevisionTargetId(null)
          }}
        />
      )}

      {entrevistaTarget && (
        <EntrevistaPrivadaModal
          key={entrevistaTarget.id}
          expediente={entrevistaTarget}
          onClose={() => setEntrevistaTargetId(null)}
          onConfirm={(id, payload) => {
            guardarActaEntrevistaPrivada(id, payload)
            setEntrevistaTargetId(null)
          }}
        />
      )}

      <ExportarInvestigacionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        vista="revisiones"
        registros={filteredList}
      />
    </div>
  )
}
