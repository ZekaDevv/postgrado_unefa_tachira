import { BookOpen } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { cn } from '../../../../utils/cn'

export function ProyectosLineasSidebar({
  lineas,
  countsByLinea,
  totalCount,
  selectedLinea,
  onSelectLinea,
  onOpenCatalogo,
}) {
  return (
    <aside
      aria-label="Líneas de investigación oficiales"
      className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-edge bg-surface p-4"
    >
      <div>
        <h2 className="border-b border-edge pb-2.5 text-xs font-semibold tracking-wider text-ink-muted uppercase">
          Líneas de Investigación
        </h2>

        <ul className="mt-2 space-y-1">
          <li>
            <button
              type="button"
              onClick={() => onSelectLinea('')}
              aria-current={selectedLinea === '' ? 'true' : undefined}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] px-3 py-2 text-left text-sm transition-colors',
                selectedLinea === ''
                  ? 'bg-accent-subtle font-semibold text-accent'
                  : 'text-ink hover:bg-surface-subtle',
              )}
            >
              <span>Todas las líneas</span>
              <span className="text-xs font-semibold tabular-nums">
                {totalCount}
              </span>
            </button>
          </li>

          {lineas.map((linea) => {
            const active = selectedLinea === linea
            const count = countsByLinea[linea] ?? 0
            return (
              <li key={linea}>
                <button
                  type="button"
                  onClick={() => onSelectLinea(active ? '' : linea)}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] px-3 py-2 text-left text-sm transition-colors',
                    active
                      ? 'bg-accent-subtle font-semibold text-accent'
                      : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                  )}
                >
                  <span className="leading-snug">{linea}</span>
                  <span className="shrink-0 text-xs font-semibold tabular-nums">
                    {count}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-4 border-t border-edge pt-3">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onOpenCatalogo}
          className="w-full justify-center"
        >
          <BookOpen size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Líneas Oficiales</span>
        </Button>
      </div>
    </aside>
  )
}
