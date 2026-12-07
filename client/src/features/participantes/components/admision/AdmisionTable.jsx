import { Eye, Pencil, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { ProgressBar } from '../../../../components/ui/ProgressBar'
import { cn } from '../../../../utils/cn'
import { getApellidosYNombres } from '../../utils/participantesSelectors'
import {
  EstadoAdmisionBadge,
  OrigenTituloBadge,
} from '../shared/ParticipanteBadges'

export function AdmisionTable({
  items,
  hasActiveFilters,
  onResetFilters,
  onView,
  onEdit,
}) {
  return (
    <section
      aria-label="Listado de admisión e ingreso"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            No se encontraron postulaciones con los filtros aplicados.
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Ajusta los criterios o registra un nuevo aspirante.
          </p>
          {hasActiveFilters && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onResetFilters}
              className="mt-4"
            >
              <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Restablecer filtros</span>
            </Button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left text-sm">
            <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <tr>
                <th className="px-4 py-3">Aspirante / Participante</th>
                <th className="px-4 py-3">Programa y Cohorte</th>
                <th className="px-4 py-3">Procedencia</th>
                <th className="px-4 py-3">Recaudos</th>
                <th className="px-4 py-3">Baremo / Entrevista</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {items.map((item) => {
                const rec = item._recaudos
                const recPct =
                  rec.total > 0
                    ? Math.round((rec.completed / rec.total) * 100)
                    : 0
                const displayName = getApellidosYNombres(item)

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
                          <p className="font-medium text-ink">{displayName}</p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-xs text-ink-muted tabular-nums">
                            <span>{item.cedula}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.expediente}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <p className="max-w-[250px] font-medium text-ink">
                        {item.programa}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                        Cohorte {item.cohorte} · Preinsc.{' '}
                        {item.fechaPreinscripcion ?? '—'}
                      </p>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <OrigenTituloBadge origen={item.origenTitulo} />
                      <p className="mt-1 max-w-[210px] truncate text-xs text-ink-secondary">
                        {item.tituloPregrado || '—'}
                      </p>
                      <p className="max-w-[210px] truncate text-[11px] text-ink-muted">
                        {item.universidadOrigen || '—'}
                      </p>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <div className="w-28">
                        <div className="flex items-baseline justify-between text-xs tabular-nums">
                          <span className="font-semibold text-ink">
                            {rec.completed} / {rec.total}
                          </span>
                          <span
                            className={cn(
                              'text-[11px] font-medium',
                              rec.isComplete ? 'text-success' : 'text-warning',
                            )}
                          >
                            {rec.isComplete
                              ? 'Completo'
                              : `-${rec.total - rec.completed}`}
                          </span>
                        </div>
                        <ProgressBar
                          value={recPct}
                          barClassName={
                            rec.isComplete ? 'bg-success' : 'bg-warning'
                          }
                          className="mt-1.5"
                        />
                      </div>
                    </td>

                    <td className="px-4 py-3 align-top text-xs tabular-nums">
                      <p className="font-semibold text-ink">
                        {item.admision.puntajeBaremo !== null
                          ? `Baremo: ${item.admision.puntajeBaremo} pts`
                          : 'Baremo pendiente'}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                        {item.admision.fechaEntrevista
                          ? `Entrev.: ${item.admision.fechaEntrevista}`
                          : 'Entrevista por definir'}
                      </p>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <EstadoAdmisionBadge estado={item.admision.estado} />
                    </td>

                    <td className="px-4 py-3 text-right align-top">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onView(item.id)}
                          aria-label={`Ver expediente de admisión de ${displayName}`}
                          title="Ver expediente y recaudos"
                        >
                          <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit(item)}
                          aria-label={`Editar registro de admisión de ${displayName}`}
                          title="Editar datos de admisión"
                        >
                          <Pencil
                            size={16}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Button>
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
