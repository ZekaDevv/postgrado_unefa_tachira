import { AlertTriangle, BookOpen, CalendarClock } from 'lucide-react'
import { cn } from '../../../../utils/cn'
import { AsignaturaEstadoBadge } from '../shared/ParticipanteBadges'

export function TrayectoriaAsignaturasTable({
  asignaturas = [],
  fechaIngreso,
}) {
  return (
    <section>
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          <BookOpen size={14} strokeWidth={1.75} className="text-accent" />
          <span>Unidades Curriculares Registradas ({asignaturas.length})</span>
        </h3>
        <span className="inline-flex items-center gap-1 text-xs text-ink-muted tabular-nums">
          <CalendarClock size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>Ingreso: {fechaIngreso ?? 'Pendiente'}</span>
        </span>
      </div>

      {asignaturas.length === 0 ? (
        <div className="rounded-[var(--radius-lg)] border border-dashed border-edge-strong bg-surface-subtle/40 px-4 py-6 text-center text-sm text-ink-muted">
          No hay unidades curriculares registradas para este participante.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-edge">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <tr>
                <th className="px-3.5 py-2.5">Código</th>
                <th className="px-3.5 py-2.5">Unidad Curricular</th>
                <th className="px-3 py-2.5 text-center">UC</th>
                <th className="px-3 py-2.5">Período</th>
                <th className="px-3 py-2.5 text-center">Intento</th>
                <th className="px-3 py-2.5 text-center">Inasist.</th>
                <th className="px-3 py-2.5 text-center">Nota</th>
                <th className="px-3.5 py-2.5">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {asignaturas.map((asig, idx) => {
                const inasistenciaCritica =
                  asig.intento > 1 && asig.inasistenciaPct >= 15
                return (
                  <tr
                    key={`${asig.codigo}-${asig.periodo}-${idx}`}
                    className="hover:bg-surface-subtle/50"
                  >
                    <td className="px-3.5 py-2.5 font-mono text-xs font-medium text-ink">
                      {asig.codigo}
                    </td>
                    <td className="px-3.5 py-2.5 text-ink">{asig.nombre}</td>
                    <td className="px-3 py-2.5 text-center text-ink-secondary tabular-nums">
                      {asig.uc}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs text-ink-secondary tabular-nums">
                      {asig.periodo}
                    </td>
                    <td className="px-3 py-2.5 text-center tabular-nums">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 text-xs font-medium',
                          asig.intento > 1
                            ? 'text-warning'
                            : 'text-ink-secondary',
                        )}
                      >
                        {asig.intento > 1 && (
                          <AlertTriangle
                            size={12}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        )}
                        #{asig.intento}
                      </span>
                    </td>
                    <td
                      className={cn(
                        'px-3 py-2.5 text-center text-xs tabular-nums',
                        inasistenciaCritica
                          ? 'font-semibold text-danger'
                          : 'text-ink-secondary',
                      )}
                    >
                      {asig.inasistenciaPct}%
                    </td>
                    <td className="px-3 py-2.5 text-center font-semibold text-ink tabular-nums">
                      {asig.calificacion !== null ? asig.calificacion : '—'}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <AsignaturaEstadoBadge estado={asig.estado} />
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
