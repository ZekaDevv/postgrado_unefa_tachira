import { AvanceInvestigacionesSvg } from '../components/resumen/AvanceInvestigacionesSvg'
import { MetricasFilaGrid } from '../components/resumen/MetricasFilaGrid'
import { ProximasDefensasHitos } from '../components/resumen/ProximasDefensasHitos'
import { SituacionAcademicaDonutSvg } from '../components/resumen/SituacionAcademicaDonutSvg'
import { ProgramaActivoBar } from '../components/shared/ProgramaActivoBar'
import { ProgramaSelectorView } from '../components/shared/ProgramaSelectorView'
import { useResumenEjecutivoView } from '../hooks/useResumenEjecutivoView'

export function ResumenEjecutivoPage() {
  const {
    programaSeleccionado,
    seleccionarPrograma,
    limpiarPrograma,
    selectorCards,
    metricas,
    avanceInvestigaciones,
    situacionAcademica,
    proximasHitos,
    isAnimated,
  } = useResumenEjecutivoView()

  if (!programaSeleccionado) {
    return (
      <ProgramaSelectorView
        titulo="Resumen Ejecutivo"
        cards={selectorCards}
        onSelectPrograma={seleccionarPrograma}
      />
    )
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6">
      <header className="border-b border-edge pb-4">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Resumen Ejecutivo
        </h1>
      </header>

      <ProgramaActivoBar
        programaSeleccionado={programaSeleccionado}
        onSelectPrograma={seleccionarPrograma}
        onCambiarPrograma={limpiarPrograma}
      />

      <MetricasFilaGrid
        metricas={metricas}
        programaSeleccionado={programaSeleccionado}
      />

      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
        <AvanceInvestigacionesSvg
          etapas={avanceInvestigaciones}
          isAnimated={isAnimated}
          programaSeleccionado={programaSeleccionado}
        />
        <SituacionAcademicaDonutSvg
          situacion={situacionAcademica}
          isAnimated={isAnimated}
          programaSeleccionado={programaSeleccionado}
        />
      </div>

      <ProximasDefensasHitos
        hitos={proximasHitos}
        programaSeleccionado={programaSeleccionado}
      />
    </div>
  )
}
