import { AlertasProgramaPanel } from '../components/alertas/AlertasProgramaPanel'
import { ConsultaProgramaPanel } from '../components/alertas/ConsultaProgramaPanel'
import { ProgramaActivoBar } from '../components/shared/ProgramaActivoBar'
import { ProgramaSelectorView } from '../components/shared/ProgramaSelectorView'
import { useAlertasConsultasView } from '../hooks/useAlertasConsultasView'

export function AlertasConsultasPage() {
  const {
    programaSeleccionado,
    seleccionarPrograma,
    limpiarPrograma,
    selectorCards,
    activeTab,
    setActiveTab,
    conteosTab,
    alertasVisibles,
    searchQuery,
    setSearchQuery,
    handleClearSearch,
    resultadosBusqueda,
    fichaSeleccionada,
    setSelectedId,
  } = useAlertasConsultasView()

  if (!programaSeleccionado) {
    return (
      <ProgramaSelectorView
        titulo="Alertas y Consultas"
        cards={selectorCards}
        onSelectPrograma={seleccionarPrograma}
      />
    )
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6">
      <header className="w-full border-b border-edge pb-4">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Alertas y Consultas
        </h1>
      </header>

      <ProgramaActivoBar
        programaSeleccionado={programaSeleccionado}
        onSelectPrograma={seleccionarPrograma}
        onCambiarPrograma={limpiarPrograma}
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="w-full min-w-0 lg:col-span-7">
          <AlertasProgramaPanel
            activeTab={activeTab}
            onTabChange={setActiveTab}
            conteosTab={conteosTab}
            alertas={alertasVisibles}
            programaSeleccionado={programaSeleccionado}
          />
        </div>

        <div className="w-full min-w-0 lg:col-span-5">
          <ConsultaProgramaPanel
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={handleClearSearch}
            resultados={resultadosBusqueda}
            fichaSeleccionada={fichaSeleccionada}
            onSelectFicha={setSelectedId}
            programaSeleccionado={programaSeleccionado}
          />
        </div>
      </div>
    </div>
  )
}
