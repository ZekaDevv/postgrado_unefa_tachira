import { Settings2, ShieldCheck } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { ROL_LABELS } from '../../constants/administracionConstants'

export function EstadosProcesoGrid({ items, onConfigure }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {items.map((proceso) => (
        <Card key={proceso.id} className="flex flex-col justify-between p-4">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
                  {proceso.proceso}
                </h2>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  {proceso.descripcion}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onConfigure(proceso)}
                className="shrink-0"
              >
                <Settings2 size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Configurar</span>
              </Button>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Estados válidos ({proceso.estados.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {proceso.estados.map((estado) => (
                  <span
                    key={estado}
                    className="inline-flex items-center rounded-[var(--radius-sm)] border border-edge bg-surface-subtle px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {estado}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 border-t border-edge pt-3">
            <div className="flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
              <ShieldCheck
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0 text-accent"
              />
              <span>
                Autorizados:{' '}
                <span className="font-normal text-ink">
                  {proceso.rolesAutorizados
                    .map((rol) => ROL_LABELS[rol] ?? rol)
                    .join(', ') || 'Sin asignar'}
                </span>
              </span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
