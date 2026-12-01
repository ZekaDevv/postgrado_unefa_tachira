import { Button } from '../../../../components/ui/Button'
import { cn } from '../../../../utils/cn'
import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../../utils/personFormatters'
import {
  formatEtapaFormal,
  getJuradoDetalle,
  getPlazoResumen,
} from '../../hooks/useEntrevistasRevisionesView'

function getAccionContextual(estado) {
  if (estado === 'Jurado por Designar') return 'Designar Jurado'
  if (estado === 'Proyecto en Revisión' || estado === 'Correcciones de Proyecto') {
    return 'Registrar Dictamen'
  }
  if (estado === 'Rústico en Revisión' || estado === 'Entrevista Privada') {
    return 'Entrevista Privada'
  }
  return null
}

function formatTutorTexto(tutor) {
  if (!tutor) return 'Sin tutor asignado'
  const nombre = getNombreCompleto(tutor)
  return tutor.gradoAcademico ? `${tutor.gradoAcademico} · ${nombre}` : nombre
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
      aria-label="Listado institucional de entrevistas y revisiones"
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
          <table className="w-full min-w-[1360px] border-collapse text-left text-sm">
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
                <th className="px-4 py-3 whitespace-nowrap">Tutor</th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Jurado Evaluador
                </th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Etapa del Trámite
                </th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Plazo Reglamentario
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
                const jurado = getJuradoDetalle(item)
                const plazo = getPlazoResumen(item)
                const accionLabel = getAccionContextual(item.estado)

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

                    <td className="max-w-[280px] min-w-[230px] px-4 py-3.5 text-sm text-ink">
                      <p title={item.titulo} className="line-clamp-2">
                        {item.titulo}
                      </p>
                    </td>

                    <td className="min-w-[170px] px-4 py-3.5 text-xs text-ink-secondary">
                      {formatTutorTexto(item.tutor)}
                    </td>

                    <td className="min-w-[240px] px-4 py-3.5 text-xs text-ink-secondary">
                      {!jurado.designado ? (
                        <span className="text-ink-muted">
                          Sin jurado designado
                        </span>
                      ) : (
                        <div className="space-y-0.5 leading-relaxed">
                          <p className="text-ink">
                            <span className="font-medium">Presidente:</span>{' '}
                            {jurado.presidente.nombre}
                            {jurado.presidente.esExterno ? ' (Externo)' : ''}
                          </p>
                          {jurado.principales.length > 0 && (
                            <p>
                              <span className="font-medium text-ink">
                                Principales:
                              </span>{' '}
                              {jurado.principales
                                .map((m) =>
                                  m.esExterno
                                    ? `${m.nombre} (Externo)`
                                    : m.nombre,
                                )
                                .join(', ')}
                            </p>
                          )}
                          <p className="text-ink-muted tabular-nums">
                            Suplentes: {jurado.suplentesTexto}
                          </p>
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3.5 text-xs font-medium whitespace-nowrap text-ink">
                      {formatEtapaFormal(item.estado)}
                    </td>

                    <td className="px-4 py-3.5 text-xs whitespace-nowrap tabular-nums">
                      <span
                        className={cn(
                          plazo.vencido
                            ? 'font-semibold text-ink underline decoration-edge-strong underline-offset-4'
                            : 'text-ink-secondary',
                        )}
                      >
                        {plazo.texto}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onView(item.id)}
                          className="text-xs font-medium text-ink-secondary underline-offset-4 transition-colors hover:text-ink hover:underline"
                        >
                          Ver Ficha
                        </button>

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
