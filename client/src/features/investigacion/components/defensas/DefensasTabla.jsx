import { Button } from '../../../../components/ui/Button'
import { getApellidosYNombres } from '../../../../utils/personFormatters'
import {
  formatEstadoCierreFormal,
  formatVeredictoFormal,
  getJuradoDefensaDetalle,
} from '../../hooks/useDefensasVeredictosView'

function formatFechaLugar(item) {
  if (item.estado === 'Apto para Defensa' || !item.defensa?.fecha) {
    return { linea1: 'Pendiente por programar', linea2: '' }
  }
  const horaTexto = item.defensa.hora ? ` · ${item.defensa.hora}` : ''
  const lugarTexto = item.defensa.lugar || item.defensa.modalidad || ''
  return {
    linea1: `${item.defensa.fecha}${horaTexto}`,
    linea2: lugarTexto,
  }
}

export function DefensasTabla({
  items,
  hasActiveFilters,
  onResetFilters,
  onView,
  onProgramarDefensa,
  onRegistrarVeredicto,
  onImprimirActa,
}) {
  return (
    <section
      aria-label="Listado institucional de defensas y veredictos"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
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
          <table className="w-full min-w-[1440px] border-collapse text-left text-sm">
            <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">Cédula</th>
                <th className="px-4 py-3 whitespace-nowrap">Participante</th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Programa Académico
                </th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Título de la Investigación
                </th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Jurado Evaluador
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Fecha y Lugar</th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Calificación y Veredicto
                </th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Estado del Cierre
                </th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {items.map((item) => {
                const participanteNombre = getApellidosYNombres(
                  item.participante,
                )
                const jurado = getJuradoDefensaDetalle(item)
                const fechaLugar = formatFechaLugar(item)
                const veredicto = formatVeredictoFormal(item.veredicto)

                const esApto = item.estado === 'Apto para Defensa'
                const esProgramadaOReprogramada =
                  item.estado === 'Defensa Programada' ||
                  item.estado === 'Suspendida / Reprogramada'
                const puedeEditarVeredicto =
                  esProgramadaOReprogramada ||
                  item.estado === 'Aprobado (Pend. Tomo)'

                return (
                  <tr
                    key={item.id}
                    className="align-top transition-colors duration-150 hover:bg-surface-subtle/50"
                  >
                    <td className="px-4 py-3.5 font-mono text-xs whitespace-nowrap text-ink-secondary tabular-nums">
                      {item.participante?.cedula || '—'}
                    </td>

                    <td className="px-4 py-3.5 font-medium text-ink">
                      {participanteNombre}
                    </td>

                    <td className="min-w-[200px] px-4 py-3.5 text-xs text-ink-secondary">
                      {item.programa}
                    </td>

                    <td className="max-w-[260px] min-w-[220px] px-4 py-3.5 text-sm text-ink">
                      <p title={item.titulo} className="line-clamp-2">
                        {item.titulo}
                      </p>
                    </td>

                    <td className="min-w-[250px] px-4 py-3.5 text-xs text-ink-secondary">
                      <div className="space-y-0.5 leading-relaxed">
                        {jurado.presidente && (
                          <p className="text-ink">
                            <span className="font-medium">Presidente:</span>{' '}
                            {jurado.presidente}
                          </p>
                        )}
                        <p>
                          <span className="font-medium text-ink">Tutor:</span>{' '}
                          {jurado.tutor}
                        </p>
                        {jurado.principales.length > 0 && (
                          <p>
                            <span className="font-medium text-ink">
                              Principales:
                            </span>{' '}
                            {jurado.principales.join(', ')}
                          </p>
                        )}
                      </div>
                    </td>

                    <td className="min-w-[180px] px-4 py-3.5 text-xs text-ink-secondary">
                      <p className="font-medium text-ink tabular-nums">
                        {fechaLugar.linea1}
                      </p>
                      {fechaLugar.linea2 && (
                        <p className="mt-0.5">{fechaLugar.linea2}</p>
                      )}
                    </td>

                    <td className="min-w-[200px] px-4 py-3.5 text-xs">
                      {!veredicto.evaluado ? (
                        <span className="text-ink-muted">
                          {veredicto.veredictoTexto}
                        </span>
                      ) : (
                        <div className="space-y-0.5">
                          <p className="font-semibold text-ink tabular-nums">
                            {veredicto.calificacionTexto}
                          </p>
                          <p className="text-ink-secondary">
                            {veredicto.veredictoTexto}
                          </p>
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3.5 text-xs font-medium text-ink">
                      {formatEstadoCierreFormal(item.estado)}
                    </td>

                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex flex-wrap items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onView(item.id)}
                          className="text-xs font-medium text-ink-secondary underline-offset-4 transition-colors hover:text-ink hover:underline"
                        >
                          Ver Ficha
                        </button>

                        {(esApto || esProgramadaOReprogramada) && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => onProgramarDefensa(item)}
                          >
                            {esApto
                              ? 'Programar Defensa'
                              : 'Reprogramar / Sustituir Jurado'}
                          </Button>
                        )}

                        {puedeEditarVeredicto && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => onRegistrarVeredicto(item)}
                          >
                            Registrar Veredicto
                          </Button>
                        )}

                        {veredicto.evaluado && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => onImprimirActa(item)}
                          >
                            Imprimir Acta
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
