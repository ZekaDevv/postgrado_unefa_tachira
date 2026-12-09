import { Eye } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { getApellidosYNombres } from '../../utils/participantesSelectors'
import {
  EstadoSolicitudBadge,
  TipoMovimientoBadge,
} from '../shared/ParticipanteBadges'

export function MovimientosTable({ items, onViewMovimiento }) {
  return (
    <section
      aria-label="Tabla de movimientos académicos"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
    >
      {items.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            No se encontraron movimientos con los filtros actuales.
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Puedes limpiar los filtros o registrar una nueva solicitud.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left text-sm">
            <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <tr>
                <th className="px-4 py-3">Solicitud</th>
                <th className="px-4 py-3">Participante</th>
                <th className="px-4 py-3">Movimiento</th>
                <th className="px-4 py-3">Motivo / Detalle</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {items.map(({ participante, movimiento }) => (
                <tr
                  key={`${participante.id}-${movimiento.id}`}
                  className="transition-colors duration-150 hover:bg-surface-subtle/60"
                >
                  <td className="px-4 py-3 align-top font-mono text-xs tabular-nums">
                    <p className="font-semibold text-ink">{movimiento.id}</p>
                    <p className="mt-0.5 text-ink-muted">
                      {movimiento.fechaSolicitud}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      Período {movimiento.periodo}
                    </p>
                  </td>

                  <td className="px-4 py-3 align-top">
                    <div className="flex items-start gap-2.5">
                      <PersonAvatar
                        src={participante.fotoUrl}
                        name={`${participante.nombres} ${participante.apellidos}`}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-ink">
                          {getApellidosYNombres(participante)}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
                          {participante.cedula}
                        </p>
                        <p className="mt-0.5 max-w-[230px] truncate text-xs text-ink-secondary">
                          {participante.programa}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3 align-top">
                    <TipoMovimientoBadge tipo={movimiento.tipo} />
                    {movimiento.causal && (
                      <p className="mt-1 text-xs text-ink-secondary">
                        {movimiento.causal}
                      </p>
                    )}
                    {movimiento.programaDestino && (
                      <p className="mt-1 max-w-[210px] truncate text-xs font-medium text-accent">
                        → {movimiento.programaDestino}
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-3 align-top">
                    <p className="line-clamp-2 max-w-[300px] text-xs leading-relaxed text-ink-secondary">
                      {movimiento.motivo}
                    </p>
                    {movimiento.resolucion && (
                      <p className="mt-1 line-clamp-1 max-w-[300px] text-[11px] text-ink-muted">
                        Resolución: {movimiento.resolucion}
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-3 align-top">
                    <EstadoSolicitudBadge estado={movimiento.estado} />
                    {movimiento.fechaResolucion && (
                      <p className="mt-1 font-mono text-[11px] text-ink-muted tabular-nums">
                        {movimiento.fechaResolucion}
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-3 text-right align-top">
                    <Button
                      variant={
                        movimiento.estado === 'Pendiente'
                          ? 'secondary'
                          : 'ghost'
                      }
                      size="sm"
                      onClick={() =>
                        onViewMovimiento({
                          participanteId: participante.id,
                          movimientoId: movimiento.id,
                        })
                      }
                    >
                      <Eye size={14} strokeWidth={1.75} aria-hidden="true" />
                      <span>
                        {movimiento.estado === 'Pendiente' ? 'Resolver' : 'Ver'}
                      </span>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
