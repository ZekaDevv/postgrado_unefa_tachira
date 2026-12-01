import { MetricasClaveGrid } from '../components/resumen/MetricasClaveGrid'
import { ProgramasComparativa } from '../components/resumen/ProgramasComparativa'
import { ProsecucionGaugeCard } from '../components/resumen/ProsecucionGaugeCard'
import { RutaInvestigacionFlow } from '../components/resumen/RutaInvestigacionFlow'
import { NIVEL_FILTROS } from '../constants/panelControlConstants'
import { useResumenEjecutivoView } from '../hooks/useResumenEjecutivoView'

export function ResumenEjecutivoPage() {
  const {
    nivelFilter,
    setNivelFilter,
    isReady,
    resumen,
    rutaInvestigacion,
    programasComparativa,
  } = useResumenEjecutivoView()

  const nivelLabel =
    NIVEL_FILTROS.find((item) => item.id === nivelFilter)?.label ?? 'Todos'

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6">
      <header className="flex flex-col gap-1 border-b border-edge pb-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Resumen Ejecutivo
        </h1>
        <span className="font-mono text-xs text-ink-muted">
          Núcleo Táchira · {nivelLabel}
        </span>
      </header>

      <div className="panel-enter grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex lg:col-span-5">
          <ProsecucionGaugeCard
            nivelFilter={nivelFilter}
            onNivelChange={setNivelFilter}
            porcentaje={resumen.avanceInvestigativoPct}
            investigacionesTotal={resumen.investigacionesTotal}
            indiceAcademicoPromedio={resumen.indiceAcademicoPromedio}
            tutoresDisponibles={resumen.tutoresDisponibles}
            personalDocenteActivo={resumen.personalDocenteActivo}
            isReady={isReady}
            className="w-full"
          />
        </div>

        <div className="flex lg:col-span-7">
          <MetricasClaveGrid resumen={resumen} className="w-full" />
        </div>
      </div>

      <div className="panel-enter panel-delay-1">
        <RutaInvestigacionFlow
          rutaInvestigacion={rutaInvestigacion}
          isReady={isReady}
        />
      </div>

      <div className="panel-enter panel-delay-2">
        <ProgramasComparativa
          programasComparativa={programasComparativa}
          nivelFilter={nivelFilter}
          isReady={isReady}
        />
      </div>
    </div>
  )
}
