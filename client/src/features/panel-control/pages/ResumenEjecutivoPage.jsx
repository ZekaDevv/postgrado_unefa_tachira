import { AlertTriangle, ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Button } from '../../../components/ui/Button'
import { cn } from '../../../utils/cn'
import { PANEL_CONTROL_PATHS } from '../../layout/constants/navigation'
import { AccionesRapidasBar } from '../components/resumen/AccionesRapidasBar'
import { ExportarResumenModal } from '../components/resumen/ExportarResumenModal'
import { InvestigacionPipelineCard } from '../components/resumen/InvestigacionPipelineCard'
import { KpiVisualGrid } from '../components/resumen/KpiVisualGrid'
import { ProgramasDistribucionCard } from '../components/resumen/ProgramasDistribucionCard'
import { ProximasDefensasCard } from '../components/resumen/ProximasDefensasCard'
import { NIVEL_FILTROS } from '../constants/panelControlConstants'
import { useResumenEjecutivoView } from '../hooks/useResumenEjecutivoView'

export function ResumenEjecutivoPage() {
  const navigate = useNavigate()
  const {
    nivelFilter,
    setNivelFilter,
    isExportModalOpen,
    setIsExportModalOpen,
    kpis,
    pipelineEtapas,
    programasDistribucion,
    proximasDefensas,
    alertasPendientesCount,
  } = useResumenEjecutivoView()

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6">
      <header className="flex flex-col gap-4 border-b border-edge pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Resumen Ejecutivo
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Coordinación de Investigación y Postgrado — UNEFA Núcleo Táchira
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Filtrar resumen por nivel académico"
            className="inline-flex rounded-[var(--radius-md)] border border-edge bg-surface-subtle p-1"
          >
            {NIVEL_FILTROS.map((filtro) => {
              const active = nivelFilter === filtro.id
              return (
                <button
                  key={filtro.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setNivelFilter(filtro.id)}
                  className={cn(
                    'rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-semibold transition-colors duration-150',
                    active
                      ? 'bg-brand text-on-brand shadow-xs'
                      : 'text-ink-secondary hover:text-ink',
                  )}
                >
                  {filtro.label}
                </button>
              )
            })}
          </div>

          {alertasPendientesCount > 0 && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(PANEL_CONTROL_PATHS.alertasConsultas)}
              className="border-warning-border bg-warning-bg text-warning hover:bg-warning-bg/80"
            >
              <AlertTriangle size={14} strokeWidth={1.75} aria-hidden="true" />
              <span className="tabular-nums">
                {alertasPendientesCount} alertas activas
              </span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Button>
          )}
        </div>
      </header>

      <AccionesRapidasBar onExportClick={() => setIsExportModalOpen(true)} />

      <div className="panel-enter">
        <KpiVisualGrid kpis={kpis} />
      </div>

      <div className="panel-enter panel-delay-1">
        <InvestigacionPipelineCard etapas={pipelineEtapas} />
      </div>

      <div className="panel-enter panel-delay-2 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ProgramasDistribucionCard
            programas={programasDistribucion}
            nivelFilter={nivelFilter}
          />
        </div>
        <div className="lg:col-span-6">
          <ProximasDefensasCard eventos={proximasDefensas} />
        </div>
      </div>

      <ExportarResumenModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        programasDistribucion={programasDistribucion}
        nivelFilter={nivelFilter}
      />
    </div>
  )
}
