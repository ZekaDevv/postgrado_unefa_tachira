import { Eye, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { ROL_LABELS } from '../../constants/administracionConstants'
import {
  AccionAuditoriaBadge,
  ResultadoAuditoriaBadge,
} from '../shared/AdministracionBadges'

export function AuditoriaTable({
  items,
  userPhotoMap = new Map(),
  hasActiveFilters,
  onResetFilters,
  onView,
}) {
  if (items.length === 0) {
    return (
      <Card className="p-10 text-center">
        <p className="text-sm font-medium text-ink">
          No se encontraron eventos de auditoría con los filtros aplicados.
        </p>
        {hasActiveFilters && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onResetFilters}
            className="mt-3"
          >
            <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Restablecer filtros</span>
          </Button>
        )}
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-edge bg-surface-subtle/60 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <th className="px-4 py-3">Fecha y Ref.</th>
              <th className="px-4 py-3">Usuario y Rol</th>
              <th className="px-4 py-3">Módulo y Acción</th>
              <th className="px-4 py-3">Registro y Detalle</th>
              <th className="px-4 py-3">Resultado</th>
              <th className="px-4 py-3 text-right">Detalle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {items.map((evento) => (
              <tr
                key={evento.id}
                className="transition-colors hover:bg-surface-subtle/40"
              >
                <td className="px-4 py-3.5 align-top font-mono text-xs tabular-nums">
                  <p className="font-semibold text-ink">{evento.fechaHora}</p>
                  <p className="mt-0.5 text-ink-muted">{evento.id}</p>
                </td>

                <td className="px-4 py-3.5 align-top">
                  <div className="flex items-start gap-2.5">
                    <PersonAvatar
                      src={userPhotoMap.get(evento.usuario)?.fotoUrl}
                      name={
                        userPhotoMap.get(evento.usuario)?.nombre ||
                        evento.usuario
                      }
                      size="xs"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-semibold text-ink">
                        @{evento.usuario}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {ROL_LABELS[evento.rol] ?? evento.rol}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3.5 align-top">
                  <p className="text-xs font-medium text-ink">{evento.modulo}</p>
                  <div className="mt-1">
                    <AccionAuditoriaBadge accion={evento.accion} />
                  </div>
                </td>

                <td className="max-w-sm px-4 py-3.5 align-top">
                  <p className="font-medium text-ink">{evento.entidad}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-ink-secondary">
                    {evento.detalle}
                  </p>
                </td>

                <td className="px-4 py-3.5 align-top">
                  <ResultadoAuditoriaBadge resultado={evento.resultado} />
                </td>

                <td className="px-4 py-3.5 text-right align-top">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onView(evento.id)}
                    title="Ver detalle del evento"
                    aria-label={`Ver detalle del evento ${evento.id}`}
                  >
                    <Eye size={15} strokeWidth={1.75} aria-hidden="true" />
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
