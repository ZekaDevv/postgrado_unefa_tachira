import { CollapsibleSummary } from '../../../../components/ui/CollapsibleSummary'

export function ProgramasCatalogosSummary({ summary, isOpen, onToggle }) {
  return (
    <CollapsibleSummary
      panelId="admin-catalogos-resumen"
      ariaLabel="Resumen de programas y catálogos institucionales"
      title="Resumen de catálogos"
      collapsedText={`Programas activos: ${summary.programasActivos}/${summary.totalProgramas} · Período vigente: ${summary.periodoActivo} · Estados configurados: ${summary.totalEstadosConfig}`}
      isOpen={isOpen}
      onToggle={onToggle}
    >
      <div className="px-4 py-3">
        <p className="text-xs font-medium text-ink-muted">Programas Activos</p>
        <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
          {summary.programasActivos}{' '}
          <span className="text-xs font-normal text-ink-muted">
            de {summary.totalProgramas} registrados
          </span>
        </p>
      </div>
      <div className="px-4 py-3">
        <p className="text-xs font-medium text-ink-muted">Período Vigente</p>
        <p className="mt-0.5 font-mono text-xl font-bold tracking-tight text-success tabular-nums">
          {summary.periodoActivo}
        </p>
      </div>
      <div className="px-4 py-3">
        <p className="text-xs font-medium text-ink-muted">
          Coordinaciones Activas
        </p>
        <p className="mt-0.5 text-xl font-bold tracking-tight text-info tabular-nums">
          {summary.coordinacionesVigentes}
        </p>
      </div>
      <div className="px-4 py-3">
        <p className="text-xs font-medium text-ink-muted">
          Estados Configurados
        </p>
        <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
          {summary.totalEstadosConfig}{' '}
          <span className="text-xs font-normal text-ink-muted">
            en {summary.totalProcesos} procesos
          </span>
        </p>
      </div>
    </CollapsibleSummary>
  )
}
