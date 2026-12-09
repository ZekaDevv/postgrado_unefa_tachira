import { Calendar, FileDown, Pencil, Plus } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Select } from '../../../../components/ui/Select'
import { formatDateVe } from '../../utils/programacionFormHelpers'

export function PeriodoContextBar({
  periodos,
  selectedPeriodo,
  onSelectPeriodo,
  onEditPeriodo,
  onNewPeriodo,
  onExportReport,
  canExport,
}) {
  if (!selectedPeriodo) {
    return (
      <section
        aria-label="Período académico"
        className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface px-5 py-3.5"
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
  const estadoTexto = selectedPeriodo.esActivo
    ? `${selectedPeriodo.estado} · Período vigente`
    : selectedPeriodo.estado

  return (
    <section
      aria-label="Período académico"
      className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex items-center gap-2">
          <label
            htmlFor="prog-periodo-selector"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            <Calendar
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="text-brand dark:text-accent"
            />
            <span>Período</span>
          </label>
          <Select
            id="prog-periodo-selector"
            value={selectedPeriodo.id}
            onChange={(e) => onSelectPeriodo(e.target.value)}
            className="h-9 w-auto min-w-[240px] text-sm font-medium"
          >
            {periodos.map((per) => (
              <option key={per.id} value={per.id}>
                {per.codigo} — {per.nombre}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary tabular-nums">
          <span className="font-medium text-ink">
            {formatDateVe(fechas?.inicioClases)} al{' '}
            {formatDateVe(fechas?.finClases)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-ink-secondary">{estadoTexto}</span>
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
        <Button
          variant="secondary"
          size="sm"
          onClick={onExportReport}
          disabled={!canExport}
        >
          <FileDown size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Exportar Reporte</span>
        </Button>
      </div>
    </section>
  )
}
