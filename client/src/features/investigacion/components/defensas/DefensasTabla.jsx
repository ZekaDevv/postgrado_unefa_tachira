import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { cn } from '../../../../utils/cn'
import { getApellidosYNombres } from '../../../../utils/personFormatters'
import {
  formatEstadoCierreFormal,
  getJuradoDefensaDetalle,
} from '../../hooks/useDefensasVeredictosView'

function formatFechaHora(item) {
  if (item.estado === 'Apto para Defensa' || !item.defensa?.fecha) {
    return 'Pendiente por programar'
  }
  return item.defensa.hora
    ? `${item.defensa.fecha} · ${item.defensa.hora}`
    : item.defensa.fecha
}

export function DefensasTabla({
  items,
  hasActiveFilters,
  onResetFilters,
  onView,
  onProgramarDefensa,
  onRegistrarVeredicto,
}) {
  return (
    <section
      aria-label="Próximas defensas programadas"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="flex items-center justify-between border-b border-edge px-4 py-3">
        <h2 className="font-serif text-lg font-semibold text-ink">
          Próximas Defensas Programadas
        </h2>
        <span className="text-xs font-semibold text-ink-secondary tabular-nums">
          {items.length}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
          <p className="text-sm font-medium text-ink">
            No hay defensas pendientes o programadas con los filtros actuales.
          </p>
          {hasActiveFilters && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onResetFilters}
              className="mt-3"
            >
              Limpiar filtros
            </Button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1140px] border-collapse text-left">
            <thead className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-muted uppercase">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">Fecha y Hora</th>
                <th className="px-4 py-3 whitespace-nowrap">Lugar</th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Participante y Programa
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Título</th>
                <th className="px-4 py-3 whitespace-nowrap">Jurado</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge text-sm">
              {items.map((item) => {
                const participanteNombre = getApellidosYNombres(
                  item.participante,
                )
                const jurado = getJuradoDefensaDetalle(item)
                const esApto = item.estado === 'Apto para Defensa'
                const esSuspendida = item.estado === 'Suspendida / Reprogramada'

                return (
                  <tr
                    key={item.id}
                    className="align-top transition-colors duration-150 hover:bg-surface-subtle/40"
                  >
                    <td className="min-w-[180px] px-4 py-3.5 whitespace-nowrap">
                      <p className="font-medium text-ink tabular-nums">
                        {formatFechaHora(item)}
                      </p>
                      <p
                        className={cn(
                          'mt-0.5 text-xs',
                          esSuspendida
                            ? 'font-medium text-warning'
                            : esApto
                              ? 'text-ink-muted'
                              : 'text-accent',
                        )}
                      >
                        {formatEstadoCierreFormal(item.estado)}
                      </p>
                    </td>

                    <td className="min-w-[190px] px-4 py-3.5 text-ink-secondary">
                      {item.defensa?.lugar || 'Por definir'}
                    </td>

                    <td className="min-w-[230px] px-4 py-3.5">
                      <div className="flex items-start gap-2.5">
                        <PersonAvatar
                          src={item.participante?.fotoUrl}
                          name={`${item.participante?.nombres ?? ''} ${item.participante?.apellidos ?? ''}`.trim()}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-ink">
                            {participanteNombre}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-secondary">
                            {item.programa}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="max-w-[260px] min-w-[210px] px-4 py-3.5 text-ink">
                      <p title={item.titulo} className="line-clamp-2">
                        {item.titulo}
                      </p>
                    </td>

                    <td className="min-w-[240px] px-4 py-3.5">
                      <p className="text-ink">
                        Presidente: {jurado.presidente || 'Sin asignar'}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-secondary">
                        Tutor: {jurado.tutor}
                        {jurado.principales.length > 0
                          ? ` · Principales: ${jurado.principales.join(', ')}`
                          : ''}
                      </p>
                    </td>

                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onView(item.id)}
                        >
                          Ver ficha
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => onProgramarDefensa(item)}
                        >
                          {esApto ? 'Programar' : 'Reprogramar'}
                        </Button>
                        {!esApto && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => onRegistrarVeredicto(item)}
                          >
                            Registrar Veredicto
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
