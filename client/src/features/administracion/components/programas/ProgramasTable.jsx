import { Pencil, Power, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { formatShortDate } from '../../utils/administracionNormalizer'
import {
  EstadoActivoBadge,
  NivelProgramaBadge,
} from '../shared/AdministracionBadges'

export function ProgramasTable({
  items,
  hasActiveFilters,
  onResetFilters,
  onEdit,
  onToggleEstado,
}) {
  if (items.length === 0) {
    return (
      <Card className="p-10 text-center">
        <p className="text-sm font-medium text-ink">
          No se encontraron programas con los criterios seleccionados.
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
              <th className="px-4 py-3">Programa</th>
              <th className="px-4 py-3">Nivel</th>
              <th className="px-4 py-3">Coordinador y Vigencia</th>
              <th className="px-4 py-3">Plan y Requisitos</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge">
            {items.map((programa) => (
              <tr
                key={programa.id}
                className="transition-colors hover:bg-surface-subtle/40"
              >
                <td className="px-4 py-3.5 align-top">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex shrink-0 rounded-[var(--radius-sm)] border border-edge-strong bg-surface-subtle px-2 py-0.5 font-mono text-xs font-semibold text-ink">
                      {programa.codigo}
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-ink">{programa.nombre}</p>
                      {programa.observaciones && (
                        <p className="mt-0.5 line-clamp-1 text-xs text-ink-muted">
                          {programa.observaciones}
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3.5 align-top">
                  <NivelProgramaBadge nivel={programa.nivel} />
                </td>

                <td className="px-4 py-3.5 align-top">
                  <div className="flex items-start gap-2.5">
                    <PersonAvatar
                      src={programa.coordinadorFotoUrl}
                      name={programa.coordinador || 'CO'}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-ink">
                        {programa.coordinador || 'Por designar'}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                        {programa.vigenciaInicio || programa.vigenciaFin
                          ? `${formatShortDate(programa.vigenciaInicio)} — ${formatShortDate(programa.vigenciaFin)}`
                          : 'Vigencia sin definir'}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3.5 align-top">
                  <p className="font-medium text-ink">
                    {programa.versionPlan || '—'}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                    {programa.ucMinimas} UC mínimas · Máx.{' '}
                    {programa.permanenciaMaxAnios} años
                  </p>
                </td>

                <td className="px-4 py-3.5 align-top">
                  <EstadoActivoBadge activo={programa.estado === 'Activo'} />
                </td>

                <td className="px-4 py-3.5 text-right align-top">
                  <div className="inline-flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(programa)}
                      title="Editar programa"
                      aria-label={`Editar ${programa.nombre}`}
                    >
                      <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onToggleEstado(programa.id)}
                      title={
                        programa.estado === 'Activo'
                          ? 'Desactivar programa'
                          : 'Activar programa'
                      }
                      aria-label={
                        programa.estado === 'Activo'
                          ? `Desactivar ${programa.nombre}`
                          : `Activar ${programa.nombre}`
                      }
                    >
                      <Power size={15} strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
