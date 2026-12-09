import { Settings2 } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { ROL_LABELS } from '../../constants/administracionConstants'

export function EstadosProcesoGrid({ items, onConfigure }) {
  return (
    <Card className="overflow-hidden">
      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <th className="px-4 py-3 whitespace-nowrap">Proceso</th>
              <th className="px-4 py-3">Estados Configurados</th>
              <th className="px-4 py-3">Roles Autorizados</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {items.map((proceso) => (
              <tr
                key={proceso.id}
                className="transition-colors hover:bg-surface-subtle/50"
              >
                <td className="px-4 py-3.5 align-top whitespace-nowrap">
                  <span className="font-medium text-ink">{proceso.proceso}</span>
                </td>

                <td className="px-4 py-3.5 align-top">
                  <p className="text-sm text-ink">
                    {proceso.estados.join(' · ')}
                  </p>
                </td>

                <td className="px-4 py-3.5 align-top">
                  <p className="text-xs text-ink-secondary">
                    {proceso.rolesAutorizados
                      .map((rol) => ROL_LABELS[rol] ?? rol)
                      .join(', ') || 'Sin asignar'}
                  </p>
                </td>

                <td className="px-4 py-3.5 text-right align-top whitespace-nowrap">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onConfigure(proceso)}
                    className="whitespace-nowrap"
                  >
                    <Settings2 size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>Configurar</span>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
