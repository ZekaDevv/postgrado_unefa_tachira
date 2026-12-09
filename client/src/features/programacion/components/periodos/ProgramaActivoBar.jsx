import { ArrowLeftRight, Plus } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'

export function ProgramaActivoBar({
  programa,
  onCambiarPrograma,
  onNuevaSeccion,
  canCreateSeccion,
}) {
  return (
    <section
      aria-label="Programa académico seleccionado"
      className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface px-4 py-3 sm:px-5"
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2.5">
        <span className="rounded-[var(--radius-sm)] border border-edge bg-surface-subtle px-2 py-0.5 text-xs font-semibold text-ink-secondary">
          {programa.nivel}
        </span>
        <h2 className="truncate font-serif text-lg font-semibold tracking-tight text-ink">
          {programa.nombre}
        </h2>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" size="sm" onClick={onCambiarPrograma}>
          <ArrowLeftRight size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Cambiar programa</span>
        </Button>

        <Button
          variant="primary"
          size="sm"
          onClick={onNuevaSeccion}
          disabled={!canCreateSeccion}
        >
          <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Nueva Sección</span>
        </Button>
      </div>
    </section>
  )
}
