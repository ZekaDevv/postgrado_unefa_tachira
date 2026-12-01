import { Calendar, Pencil, Plus } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Select } from '../../../../components/ui/Select'
import { formatDateVe } from '../../utils/programacionFormHelpers'
import { EstadoPeriodoBadge, VigenteBadge } from './ProgramacionBadges'

export function PeriodoContextBar({
  periodos,
  selectedPeriodo,
  onSelectPeriodo,
  onEditPeriodo,
  onNewPeriodo,
}) {
  if (!selectedPeriodo) {
    return (
      <section
        aria-label="Contexto de período académico"
        className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface p-4 shadow-xs"
      >
        <p className="text-sm text-ink-secondary">
          No hay períodos académicos registrados.
        </p>
        <Button variant="primary" size="sm" onClick={onNewPeriodo}>
          <Plus size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Nuevo Período</span>
        </Button>
      </section>
    )
  }

  const { fechas } = selectedPeriodo

  return (
    <section
      aria-label="Contexto de período académico"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-4 shadow-xs"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="prog-periodo-selector"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              <Calendar
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-accent"
              />
              <span>Período</span>
            </label>
            <Select
              id="prog-periodo-selector"
              value={selectedPeriodo.id}
              onChange={(e) => onSelectPeriodo(e.target.value)}
              className="h-9 w-auto min-w-[240px] font-medium"
            >
              {periodos.map((per) => (
                <option key={per.id} value={per.id}>
                  {per.codigo} — {per.nombre}
                  {per.esActivo ? ' (Vigente)' : ''}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <EstadoPeriodoBadge estado={selectedPeriodo.estado} />
            {selectedPeriodo.esActivo && <VigenteBadge />}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onEditPeriodo(selectedPeriodo)}
          >
            <Pencil size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Editar Período</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={onNewPeriodo}>
            <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Nuevo Período</span>
          </Button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-edge/80 pt-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 px-3 py-2">
          <p className="text-[11px] font-medium text-ink-muted">
            Inicio de Clases
          </p>
          <p className="mt-0.5 text-xs font-semibold text-ink tabular-nums">
            {formatDateVe(fechas?.inicioClases)}
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 px-3 py-2">
          <p className="text-[11px] font-medium text-ink-muted">
            Fin de Clases
          </p>
          <p className="mt-0.5 text-xs font-semibold text-ink tabular-nums">
            {formatDateVe(fechas?.finClases)}
          </p>
        </div>

        {selectedPeriodo.observaciones && (
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 px-3 py-2 sm:col-span-2">
            <p className="text-[11px] font-medium text-ink-muted">
              Observaciones
            </p>
            <p className="mt-0.5 truncate text-xs text-ink-secondary">
              {selectedPeriodo.observaciones}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
