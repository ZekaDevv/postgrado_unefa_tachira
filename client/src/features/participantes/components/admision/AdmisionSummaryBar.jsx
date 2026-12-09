import { CollapsibleSummary } from '../../../../components/ui/CollapsibleSummary'
import { cn } from '../../../../utils/cn'

function SummaryFilterButton({
  label,
  value,
  suffix,
  valueClassName,
  isActive,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={cn(
        'group flex w-full cursor-pointer flex-col items-start px-4 py-3 text-left transition-colors duration-150 focus-visible:z-10',
        isActive
          ? 'bg-accent-subtle/70 ring-1 ring-accent/40 ring-inset'
          : 'hover:bg-surface-subtle/70',
      )}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span
          className={cn(
            'text-xs font-medium',
            isActive ? 'text-accent' : 'text-ink-muted group-hover:text-ink',
          )}
        >
          {label}
        </span>
        {isActive && (
          <span className="rounded-[var(--radius-xs)] bg-accent/15 px-1.5 py-0.5 text-[10px] font-semibold text-accent">
            Activo
          </span>
        )}
      </div>
      <p
        className={cn(
          'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
          valueClassName,
        )}
      >
        {value}{' '}
        {suffix && (
          <span className="text-xs font-normal text-ink-muted">{suffix}</span>
        )}
      </p>
    </button>
  )
}

export function AdmisionSummaryBar({
  programaSeleccionado,
  summary,
  activeSummaryKey,
  onToggleFilter,
  isOpen,
  onToggleOpen,
}) {
  return (
    <CollapsibleSummary
      panelId="admision-resumen-panel"
      ariaLabel="Resumen estadístico de admisión del programa"
      title={`Resumen de admisión · ${programaSeleccionado}`}
      collapsedText={`Total: ${summary.total} · En proceso: ${summary.enProceso} · Entrevistas: ${summary.entrevistas} · Recaudos incompletos: ${summary.recaudosPendientes}`}
      isOpen={isOpen}
      onToggle={onToggleOpen}
    >
      <SummaryFilterButton
        label="En proceso de admisión"
        value={summary.enProceso}
        suffix={`de ${summary.total} registros`}
        valueClassName="text-ink"
        isActive={activeSummaryKey === 'enProceso'}
        onClick={() => onToggleFilter('enProceso')}
      />
      <SummaryFilterButton
        label="Entrevistas programadas"
        value={summary.entrevistas}
        valueClassName="text-info"
        isActive={activeSummaryKey === 'entrevistas'}
        onClick={() => onToggleFilter('entrevistas')}
      />
      <SummaryFilterButton
        label="Recaudos incompletos"
        value={summary.recaudosPendientes}
        valueClassName={
          summary.recaudosPendientes > 0 ? 'text-warning' : 'text-ink'
        }
        isActive={activeSummaryKey === 'recaudosPendientes'}
        onClick={() => onToggleFilter('recaudosPendientes')}
      />
      <SummaryFilterButton
        label="Ingresos formalizados"
        value={summary.admitidos}
        valueClassName="text-success"
        isActive={activeSummaryKey === 'admitidos'}
        onClick={() => onToggleFilter('admitidos')}
      />
    </CollapsibleSummary>
  )
}
