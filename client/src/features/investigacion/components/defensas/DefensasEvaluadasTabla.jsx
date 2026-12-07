import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { cn } from '../../../../utils/cn'
import { getApellidosYNombres } from '../../../../utils/personFormatters'
import { formatVeredictoFormal } from '../../hooks/useDefensasVeredictosView'

function getPlazoTomoResumen(item) {
  if (item.estado === 'Cerrado / Consignado') {
    return { texto: 'Consignado en Secretaría y biblioteca', tono: 'success' }
  }
  if (item.estado === 'No Aprobado') {
    return {
      texto: item.veredicto?.nuevaEntregaTresMeses
        ? 'Nueva entrega en máximo 3 meses'
        : 'No aplica',
      tono: 'muted',
    }
  }
  const fechaLimite = item.plazos?.fechaLimiteTomoCorregido
  if (!fechaLimite) {
    return { texto: 'Plazo de 10 días activo', tono: 'warning' }
  }
  const hoy = new Date().toISOString().slice(0, 10)
  const vencido = fechaLimite < hoy
  return {
    texto: vencido
      ? `Plazo de 10 días vencido (${fechaLimite})`
      : `Vence el ${fechaLimite} (10 días)`,
    tono: vencido ? 'danger' : 'warning',
  }
}

export function DefensasEvaluadasTabla({
  items,
  onView,
  onRegistrarVeredicto,
  onImprimirActa,
}) {
  return (
    <section
      aria-label="Evaluados y cierre post-defensa"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="flex items-center justify-between border-b border-edge px-4 py-3">
        <h2 className="font-serif text-lg font-semibold text-ink">
          Evaluados y Cierre Post-Defensa
        </h2>
        <span className="text-xs font-semibold text-ink-secondary tabular-nums">
          {items.length}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="px-6 py-10 text-center">
          <p className="text-sm font-medium text-ink">
            No hay expedientes evaluados con los filtros actuales.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-muted uppercase">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">Participante</th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Calificación y Veredicto
                </th>
                <th className="px-4 py-3 whitespace-nowrap">
                  Plazo de 10 días para tomo corregido
                </th>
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
                const veredicto = formatVeredictoFormal(item.veredicto)
                const plazoTomo = getPlazoTomoResumen(item)
                const pendienteTomo = item.estado === 'Aprobado (Pend. Tomo)'

                return (
                  <tr
                    key={item.id}
                    className="align-top transition-colors duration-150 hover:bg-surface-subtle/40"
                  >
                    <td className="min-w-[240px] px-4 py-3.5">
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

                    <td className="min-w-[260px] px-4 py-3.5">
                      <p className="font-semibold text-ink tabular-nums">
                        {veredicto.calificacionTexto || '—'}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-secondary">
                        {veredicto.veredictoTexto}
                      </p>
                    </td>

                    <td className="min-w-[240px] px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={cn(
                          'text-sm tabular-nums',
                          plazoTomo.tono === 'danger' &&
                            'font-semibold text-danger',
                          plazoTomo.tono === 'warning' &&
                            'font-medium text-warning',
                          plazoTomo.tono === 'success' &&
                            'font-medium text-success',
                          plazoTomo.tono === 'muted' && 'text-ink-muted',
                        )}
                      >
                        {plazoTomo.texto}
                      </span>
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
                        {pendienteTomo && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => onRegistrarVeredicto(item)}
                          >
                            Cerrar entrega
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
