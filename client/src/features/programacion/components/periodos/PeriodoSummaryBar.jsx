import { CollapsibleSummary } from '../../../../components/ui/CollapsibleSummary'
import { cn } from '../../../../utils/cn'

export function PeriodoSummaryBar({ kpis, isOpen, onToggle }) {
  return (
    <CollapsibleSummary
      panelId="programacion-resumen-panel"
      ariaLabel="Resumen de planificación del período"
      title="Resumen del período"
      collapsedText={`Cohortes: ${kpis.totalCohortes} · Secciones: ${kpis.totalSeccionesOfertadas} · Docentes: ${kpis.docentesAsignadosCount} · Alertas: ${kpis.alertasOfertaCount}`}
      isOpen={isOpen}
      onToggle={onToggle}
    >
      <div className="px-4 py-3">
        <p className="text-xs font-medium text-ink-muted">Cohortes Activas</p>
        <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
          {kpis.totalCohortes}{' '}
          <span className="text-xs font-normal text-ink-muted">
            ({kpis.cohortesEnEscolaridad} en escolaridad)
          </span>
        </p>
      </div>
      <div className="px-4 py-3">
        <p className="text-xs font-medium text-ink-muted">
          Secciones Ofertadas
        </p>
        <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
          {kpis.totalSeccionesOfertadas}{' '}
          <span className="text-xs font-normal text-ink-muted">
            ({kpis.doctoradoCount} Doct. · {kpis.maestriaCount} Maest.)
          </span>
        </p>
      </div>
      <div className="px-4 py-3">
        <p className="text-xs font-medium text-ink-muted">
          Docentes Asignados
        </p>
        <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
          {kpis.docentesAsignadosCount}
        </p>
      </div>
      <div className="px-4 py-3">
        <p className="text-xs font-medium text-ink-muted">Alertas de Oferta</p>
        <p
          className={cn(
            'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
            kpis.alertasOfertaCount > 0 ? 'text-danger' : 'text-success',
          )}
        >
          {kpis.alertasOfertaCount}
        </p>
      </div>
    </CollapsibleSummary>
  )
}
