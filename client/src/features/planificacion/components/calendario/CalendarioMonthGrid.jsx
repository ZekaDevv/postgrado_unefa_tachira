import { useMemo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { cn } from '../../../../utils/cn'
import { getTodayIsoDate } from '../../../../utils/fileDownload'
import {
  DIAS_SEMANA_CORTO,
  MESES_ES,
} from '../../constants/planificacionConstants'
import { buildMonthGrid } from '../../utils/planificacionSelectors'

const EVENT_PILL_STYLES = {
  Vencida: 'border-danger-border bg-danger-bg text-danger',
  Cumplida: 'border-success-border bg-success-bg text-success',
  'En Curso': 'border-accent/30 bg-accent-subtle text-accent',
  Reprogramada: 'border-warning-border bg-warning-bg text-warning',
  Programada: 'border-info-border bg-info-bg text-info',
}

export function CalendarioMonthGrid({
  year,
  month,
  actividades,
  onPrevMonth,
  onNextMonth,
  onToday,
  onSelectActividad,
}) {
  const todayIso = getTodayIsoDate()

  const cells = useMemo(() => buildMonthGrid(year, month), [year, month])

  const eventsByDate = useMemo(() => {
    const map = new Map()
    for (const act of actividades) {
      if (!act.fechaInicio) continue
      const list = map.get(act.fechaInicio) ?? []
      list.push(act)
      map.set(act.fechaInicio, list)
    }
    return map
  }, [actividades])

  return (
    <section
      aria-label={`Calendario mensual de ${MESES_ES[month]} ${year}`}
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
    >
      {/* Cabecera de navegación mensual */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge bg-surface-subtle/50 px-4 py-3">
        <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
          {MESES_ES[month]} {year}
        </h2>

        <div className="flex items-center gap-1.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={onPrevMonth}
            aria-label="Mes anterior"
          >
            <ChevronLeft size={15} strokeWidth={1.75} aria-hidden="true" />
          </Button>
          <Button variant="secondary" size="sm" onClick={onToday}>
            Hoy
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={onNextMonth}
            aria-label="Mes siguiente"
          >
            <ChevronRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Grilla mensual responsiva */}
      <div className="overflow-x-auto">
        <div className="min-w-[700px]">
          <div className="grid grid-cols-7 border-b border-edge bg-surface-subtle text-center text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            {DIAS_SEMANA_CORTO.map((dia) => (
              <div key={dia} className="px-2 py-2">
                {dia}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 divide-x divide-y divide-edge">
            {cells.map((cell, idx) => {
              if (!cell) {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="min-h-[104px] bg-surface-subtle/30"
                  />
                )
              }

              const dayEvents = eventsByDate.get(cell.iso) ?? []
              const isToday = cell.iso === todayIso

              return (
                <div
                  key={cell.iso}
                  className={cn(
                    'flex min-h-[104px] flex-col gap-1 p-2',
                    isToday && 'bg-accent-subtle/35',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums',
                        isToday
                          ? 'bg-accent text-on-accent'
                          : 'text-ink-secondary',
                      )}
                    >
                      {cell.day}
                    </span>
                    {dayEvents.length > 0 && (
                      <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                        {dayEvents.length}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    {dayEvents.slice(0, 3).map((ev) => (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => onSelectActividad(ev.id)}
                        title={`${ev.titulo} (${ev._estadoEfectivo})`}
                        className={cn(
                          'w-full truncate rounded-[var(--radius-xs)] border px-1.5 py-0.5 text-left text-[11px] font-medium transition-opacity hover:opacity-85',
                          EVENT_PILL_STYLES[ev._estadoEfectivo] ??
                            EVENT_PILL_STYLES.Programada,
                        )}
                      >
                        {ev.hora ? `${ev.hora} ` : ''}
                        {ev.titulo}
                      </button>
                    ))}
                    {dayEvents.length > 3 && (
                      <span className="px-1 text-[10px] font-medium text-ink-muted">
                        +{dayEvents.length - 3} más
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
