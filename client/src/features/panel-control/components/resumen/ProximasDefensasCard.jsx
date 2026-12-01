import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Badge } from '../../../../components/ui/Badge'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { cn } from '../../../../utils/cn'

const TONE_CLASSES = {
  accent: {
    calendar: 'border-accent/30 bg-accent-subtle text-accent',
    badge: 'bg-accent-subtle text-accent border-accent/25',
    dot: 'bg-accent',
  },
  warning: {
    calendar: 'border-warning-border bg-warning-bg text-warning',
    badge: 'bg-warning-bg text-warning border-warning-border',
    dot: 'bg-warning',
  },
  info: {
    calendar: 'border-info-border bg-info-bg text-info',
    badge: 'bg-info-bg text-info border-info-border',
    dot: 'bg-info',
  },
}

export function ProximasDefensasCard({ eventos }) {
  const navigate = useNavigate()

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge px-6 py-4">
        <h2 className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink">
          Próximas Defensas y Entrevistas
        </h2>
        <span className="font-mono text-xs font-semibold tabular-nums text-ink-secondary">
          {eventos.length} programadas
        </span>
      </div>

      {eventos.length === 0 ? (
        <div className="flex flex-1 items-center justify-center px-6 py-12 text-center text-sm text-ink-secondary">
          No hay defensas públicas ni entrevistas privadas programadas para este
          filtro.
        </div>
      ) : (
        <div className="flex-1 divide-y divide-edge">
          {eventos.map((ev) => {
            const tone = TONE_CLASSES[ev.tone] ?? TONE_CLASSES.accent

            return (
              <article
                key={ev.id}
                className="flex flex-col gap-4 px-5 py-4 transition-colors duration-200 hover:bg-surface-subtle/45 sm:flex-row sm:items-start"
              >
                <div
                  className={cn(
                    'flex w-16 shrink-0 flex-col items-center justify-center rounded-[var(--radius-md)] border py-2 text-center',
                    tone.calendar,
                  )}
                >
                  <span className="font-sans text-2xl font-bold leading-none tabular-nums">
                    {ev.dia}
                  </span>
                  <span className="mt-1 font-mono text-[11px] font-semibold tracking-wider">
                    {ev.mesCorto}
                  </span>
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge dotClassName={tone.dot} className={tone.badge}>
                      {ev.tipoEvento}
                    </Badge>
                    <span className="font-mono text-xs tabular-nums text-ink-secondary">
                      {ev.codigo}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-ink">
                    {ev.participanteNombre}
                  </p>

                  <p className="line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                    {ev.titulo}
                  </p>

                  <p className="text-xs font-medium text-ink-secondary">
                    {ev.programa}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-ink-secondary">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
                        {ev.hora}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {ev.lugar}
                      </span>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(ev.rutaDestino)}
                      className="h-7 px-2 text-xs text-accent hover:text-accent-hover"
                    >
                      <span>Gestionar</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </Card>
  )
}
