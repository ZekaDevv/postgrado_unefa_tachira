import { useMemo, useState } from 'react'
import { Button } from '../../../components/ui/Button'
import {
  ProgramScopeBar,
  ProgramScopeGrid,
} from '../../../components/ui/ProgramScopeSelector'
import { EntrevistaPrivadaModal } from '../components/entrevistas/EntrevistaPrivadaModal'
import { EntrevistasFiltros } from '../components/entrevistas/EntrevistasFiltros'
import { EntrevistasTabla } from '../components/entrevistas/EntrevistasTabla'
import { JuradoFormModal } from '../components/entrevistas/JuradoFormModal'
import { RevisionProyectoModal } from '../components/entrevistas/RevisionProyectoModal'
import { ExpedienteDetalleModal } from '../components/shared/ExpedienteDetalleModal'
import { ExportarInvestigacionModal } from '../components/shared/ExportarInvestigacionModal'
import { useEntrevistasRevisionesView } from '../hooks/useEntrevistasRevisionesView'
import { useInvestigacion } from '../hooks/useInvestigacion'
import {
  INVESTIGACION_SCOPE_OPTIONS,
  buildInvestigacionProgramGroups,
  useInvestigacionProgramaScope,
} from '../hooks/useInvestigacionProgramaScope'

export function EntrevistasRevisionesPage() {
  const {
    expedientes,
    asignarJurado,
    registrarDictamenRevision,
    guardarActaEntrevistaPrivada,
  } = useInvestigacion()

  const {
    programaSeleccionado,
    nivelPrograma,
    seleccionarPrograma,
    limpiarPrograma,
  } = useInvestigacionProgramaScope()

  const {
    countByPrograma,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    tabCounts,
    filteredList,
    hasActiveFilters,
    resetFilters,
  } = useEntrevistasRevisionesView(expedientes, programaSeleccionado)

  const [viewingId, setViewingId] = useState(null)
  const [juradoTargetId, setJuradoTargetId] = useState(null)
  const [revisionTargetId, setRevisionTargetId] = useState(null)
  const [entrevistaTargetId, setEntrevistaTargetId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const programGroups = useMemo(
    () => buildInvestigacionProgramGroups(countByPrograma, 'en revisión'),
    [countByPrograma],
  )

  if (!programaSeleccionado) {
    return (
      <ProgramScopeGrid
        title="Entrevistas y Revisiones"
        groups={programGroups}
        onSelect={seleccionarPrograma}
      />
    )
  }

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

      <ProgramScopeBar
        badgeLabel={nivelPrograma}
        selectedValue={programaSeleccionado}
        selectedLabel={programaSeleccionado}
        options={INVESTIGACION_SCOPE_OPTIONS}
        onSelect={(prog) => {
          seleccionarPrograma(prog)
          setActiveTab('todas')
          resetFilters()
        }}
        onClear={() => {
          limpiarPrograma()
          setActiveTab('todas')
          resetFilters()
        }}
      />

      <EntrevistasFiltros
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabCounts={tabCounts}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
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
