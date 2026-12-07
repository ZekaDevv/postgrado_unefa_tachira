import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { cn } from '../../../../utils/cn'
import { getApellidosYNombres } from '../../../../utils/personFormatters'
import {
  formatEtapaFormal,
  getJuradoDetalle,
  getPlazoResumen,
} from '../../hooks/useEntrevistasRevisionesView'

function getAccionContextual(estado) {
  if (estado === 'Jurado por Designar') return 'Designar Jurado'
  if (
    estado === 'Proyecto en Revisión' ||
    estado === 'Correcciones de Proyecto'
  ) {
    return 'Registrar Dictamen'
  }
  if (estado === 'Rústico en Revisión' || estado === 'Entrevista Privada') {
    return 'Entrevista Privada'
  }
  return null
}

export function EntrevistasTabla({
  items,
  hasActiveFilters,
  onResetFilters,
  onView,
  onDesignarJurado,
  onRegistrarDictamen,
  onEntrevistaPrivada,
}) {
  const handleAccionContextual = (item) => {
    if (item.estado === 'Jurado por Designar') {
      onDesignarJurado(item)
    } else if (
      item.estado === 'Proyecto en Revisión' ||
      item.estado === 'Correcciones de Proyecto'
    ) {
      onRegistrarDictamen(item)
    } else if (
      item.estado === 'Rústico en Revisión' ||
      item.estado === 'Entrevista Privada'
    ) {
      onEntrevistaPrivada(item)
    }
  }

  return (
    <section
      aria-label="Listado de entrevistas y revisiones"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            No se encontraron expedientes en esta etapa.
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
          <table className="w-full min-w-[1180px] border-collapse text-left">
            <thead className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-muted uppercase">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">Cédula</th>
                <th className="px-4 py-3 whitespace-nowrap">Participante</th>
                <th className="px-4 py-3 whitespace-nowrap">Programa</th>
                <th className="px-4 py-3 whitespace-nowrap">Título</th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Jurado Evaluador
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Etapa y Plazo</th>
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
                const jurado = getJuradoDetalle(item)
                const plazo = getPlazoResumen(item)
                const accionLabel = getAccionContextual(item.estado)

                return (
                  <tr
                    key={item.id}
                    className="align-top transition-colors duration-150 hover:bg-surface-subtle/40"
                  >
                    <td className="px-4 py-3.5 font-mono whitespace-nowrap text-ink-secondary tabular-nums">
                      {item.participante?.cedula || '—'}
                    </td>

                    <td className="min-w-[190px] px-4 py-3.5 font-medium text-ink">
                      <div className="flex items-center gap-2.5">
                        <PersonAvatar
                          src={item.participante?.fotoUrl}
                          name={`${item.participante?.nombres ?? ''} ${item.participante?.apellidos ?? ''}`.trim()}
                          size="xs"
                        />
                        <span>{participanteNombre}</span>
                      </div>
                    </td>

                    <td className="min-w-[200px] px-4 py-3.5 text-ink-secondary">
                      {item.programa}
                    </td>

                    <td className="max-w-[270px] min-w-[220px] px-4 py-3.5 text-ink">
                      <p title={item.titulo} className="line-clamp-2">
                        {item.titulo}
                      </p>
                    </td>

                    <td className="min-w-[230px] px-4 py-3.5 text-ink-secondary">
                      {!jurado.designado ? (
                        <span className="text-ink-muted">
                          Sin jurado designado
                        </span>
                      ) : (
                        <div className="space-y-1">
                          <p className="text-ink">
                            Presidente: {jurado.presidente.nombre}
                            {jurado.presidente.esExterno ? ' (Externo)' : ''}
                          </p>
                          <p className="text-xs text-ink-secondary">
                            {jurado.principales.length > 0
                              ? `Principales: ${jurado.principales.map((m) => (m.esExterno ? `${m.nombre} (Externo)` : m.nombre)).join(', ')} · `
                              : ''}
                            {jurado.suplentesTexto}
                          </p>
                        </div>
                      )}
                    </td>

                    <td className="min-w-[180px] px-4 py-3.5 whitespace-nowrap">
                      <p className="font-medium text-ink">
                        {formatEtapaFormal(item.estado)}
                      </p>
                      <p
                        className={cn(
                          'mt-0.5 text-xs tabular-nums',
                          plazo.vencido
                            ? 'font-semibold text-danger'
                            : 'text-ink-secondary',
                        )}
                      >
                        {plazo.texto}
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
                        {accionLabel && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleAccionContextual(item)}
                          >
                            {accionLabel}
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
