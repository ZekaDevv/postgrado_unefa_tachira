import { ArrowLeftRight } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { PROGRAMAS_POSTGRADO } from '../../constants/panelControlConstants'
import { getNivelDePrograma } from '../../utils/panelControlAlertas'

export function ProgramaActivoBar({
  programaSeleccionado,
  onSelectPrograma,
  onCambiarPrograma,
}) {
  const nivel = getNivelDePrograma(programaSeleccionado)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface px-4 py-3 sm:px-5">
      <div className="flex min-w-0 flex-wrap items-center gap-2.5">
        <span className="rounded-[var(--radius-sm)] border border-edge bg-brand-subtle px-2 py-0.5 text-xs font-semibold text-brand">
          {nivel}
        </span>
        <span className="truncate text-sm font-semibold text-ink sm:text-base">
          {programaSeleccionado}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Seleccionar otro programa académico"
          value={programaSeleccionado}
          onChange={(event) => onSelectPrograma(event.target.value)}
          className="h-8 max-w-[260px] rounded-[var(--radius-md)] border border-edge-strong bg-surface px-2.5 text-xs font-medium text-ink transition-colors hover:border-brand"
        >
          {PROGRAMAS_POSTGRADO.map((prog) => (
            <option key={prog.id} value={prog.nombre}>
              {prog.nombre}
            </option>
          ))}
        </select>

        <Button variant="secondary" size="sm" onClick={onCambiarPrograma}>
          <ArrowLeftRight size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Cambiar programa</span>
        </Button>
      </div>
    </div>
  )
}
