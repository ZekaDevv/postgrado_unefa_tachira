import { useState } from 'react'
import { ActaDefensaPrintSheet } from '../components/defensas/ActaDefensaPrintSheet'
import { DefensasFiltros } from '../components/defensas/DefensasFiltros'
import { DefensasTabla } from '../components/defensas/DefensasTabla'
import { ProgramarDefensaModal } from '../components/defensas/ProgramarDefensaModal'
import { VeredictoActaModal } from '../components/defensas/VeredictoActaModal'
import { ExpedienteDetalleModal } from '../components/shared/ExpedienteDetalleModal'
import { ExportarInvestigacionModal } from '../components/shared/ExportarInvestigacionModal'
import { useDefensasVeredictosView } from '../hooks/useDefensasVeredictosView'
import { useInvestigacion } from '../hooks/useInvestigacion'

export function DefensasVeredictosPage() {
  const {
    expedientes,
    programarDefensa,
    suspenderDefensa,
    sustituirMiembroJurado,
    emitirVeredicto,
  } = useInvestigacion()

  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    programaFilter,
    setProgramaFilter,
    estadoFilter,
    setEstadoFilter,
    tabCounts,
    filteredList,
    hasActiveFilters,
    resetFilters,
  } = useDefensasVeredictosView(expedientes)

  const [viewingId, setViewingId] = useState(null)
  const [programarTargetId, setProgramarTargetId] = useState(null)
  const [veredictoTargetId, setVeredictoTargetId] = useState(null)
  const [printingId, setPrintingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const viewingExpediente = viewingId
    ? (expedientes.find((item) => item.id === viewingId) ?? null)
    : null
  const programarTarget = programarTargetId
    ? (expedientes.find((item) => item.id === programarTargetId) ?? null)
    : null
  const veredictoTarget = veredictoTargetId
    ? (expedientes.find((item) => item.id === veredictoTargetId) ?? null)
    : null
  const printingExpediente = printingId
    ? (expedientes.find((item) => item.id === printingId) ?? null)
    : null

  const handleImprimirActa = (item) => {
    setPrintingId(item.id)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print()
      })
    })
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Defensas y Veredictos
      </h1>

      <DefensasFiltros
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabCounts={tabCounts}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        programaFilter={programaFilter}
        onProgramaChange={setProgramaFilter}
        estadoFilter={estadoFilter}
        onEstadoChange={setEstadoFilter}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        onOpenExport={() => setIsExportOpen(true)}
        totalVisible={filteredList.length}
      />

      <DefensasTabla
        items={filteredList}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        onView={setViewingId}
        onProgramarDefensa={(item) => setProgramarTargetId(item.id)}
        onRegistrarVeredicto={(item) => setVeredictoTargetId(item.id)}
        onImprimirActa={handleImprimirActa}
      />

      <ExpedienteDetalleModal
        expediente={viewingExpediente}
        onClose={() => setViewingId(null)}
      />

      {programarTarget && (
        <ProgramarDefensaModal
          key={programarTarget.id}
          expediente={programarTarget}
          onClose={() => setProgramarTargetId(null)}
          onProgramar={(id, payload) => {
            programarDefensa(id, payload)
            setProgramarTargetId(null)
          }}
          onSuspender={(id, payload) => {
            suspenderDefensa(id, payload)
            setProgramarTargetId(null)
          }}
          onSustituirJurado={sustituirMiembroJurado}
        />
      )}

      {veredictoTarget && (
        <VeredictoActaModal
          key={veredictoTarget.id}
          expediente={veredictoTarget}
          onClose={() => setVeredictoTargetId(null)}
          onConfirm={(id, payload) => {
            emitirVeredicto(id, payload)
            setVeredictoTargetId(null)
          }}
        />
      )}

      <ExportarInvestigacionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        vista="defensas"
        registros={filteredList}
      />

      <ActaDefensaPrintSheet expediente={printingExpediente} />
    </div>
  )
}
