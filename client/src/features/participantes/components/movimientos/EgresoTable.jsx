import { ClipboardCheck } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { ProgressBar } from '../../../../components/ui/ProgressBar'
import { cn } from '../../../../utils/cn'
import { getApellidosYNombres } from '../../utils/participantesSelectors'
import { CondicionBadge } from '../shared/ParticipanteBadges'

export function EgresoTable({ items, onVerifyEgreso }) {
  return (
    <section
      aria-label="Tabla de candidatos a grado y egresados"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
    >
      {items.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            No se encontraron candidatos o egresados con los filtros actuales.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left text-sm">
            <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <tr>
                <th className="px-4 py-3">Participante</th>
                <th className="px-4 py-3">Programa y Avance</th>
                <th className="px-4 py-3">Modalidad / Fecha</th>
                <th className="px-4 py-3">Requisitos de Grado</th>
                <th className="px-4 py-3">Condición</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {items.map((item) => {
                const req = item._reqGrado
                const pct = Math.round((req.completed / req.total) * 100)

                return (
                  <tr
                    key={item.id}
                    className="transition-colors duration-150 hover:bg-surface-subtle/60"
                  >
                    <td className="px-4 py-3 align-top">
                      <div className="flex items-start gap-2.5">
                        <PersonAvatar
                          src={item.fotoUrl}
                          name={`${item.nombres} ${item.apellidos}`}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-ink">
                            {getApellidosYNombres(item)}
                          </p>
                          <div className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-ink-muted tabular-nums">
                            <span>{item.cedula}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.expediente}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <p className="max-w-[260px] font-medium text-ink">
                        {item.programa}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                        Cohorte {item.cohorte} ·{' '}
                        {item.trayectoria.unidadesCreditoAprobadas}/
                        {item._programaCfg.ucMinimas} UC · Índice{' '}
                        {item.trayectoria.indiceAcademico.toFixed(2)}
                      </p>
                    </td>

                    <td className="px-4 py-3 align-top text-xs">
                      <p className="font-medium text-ink">
                        {item.egreso.modalidadGrado || 'Por definir'}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-ink-muted tabular-nums">
                        {item.egreso.fechaEgreso
                          ? `Egreso: ${item.egreso.fechaEgreso}`
                          : 'Fecha pendiente'}
                      </p>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <div className="w-36">
                        <div className="flex items-baseline justify-between text-xs tabular-nums">
                          <span className="font-semibold text-ink">
                            {req.completed} / {req.total}
                          </span>
                          <span
                            className={cn(
                              'text-[11px] font-medium',
                              req.isComplete
                                ? 'text-success'
                                : 'text-ink-muted',
                            )}
                          >
                            {pct}%
                          </span>
                        </div>
                        <ProgressBar
                          value={pct}
                          barClassName={
                            req.isComplete ? 'bg-success' : 'bg-accent'
                          }
                          className="mt-1.5"
                        />
                      </div>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <CondicionBadge condicion={item.condicionAcademica} />
                    </td>

                    <td className="px-4 py-3 text-right align-top">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onVerifyEgreso(item.id)}
                      >
                        <ClipboardCheck
                          size={14}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>Verificar</span>
                      </Button>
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
