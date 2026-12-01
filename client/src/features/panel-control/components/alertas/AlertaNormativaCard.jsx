import { ArrowUpRight, Check, RotateCcw } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Badge } from '../../../../components/ui/Badge'
import { Button } from '../../../../components/ui/Button'
import { cn } from '../../../../utils/cn'
import { ALERTA_SEVERIDADES } from '../../constants/panelControlConstants'

export function AlertaNormativaCard({
  alerta,
  onToggleAtendida,
  onConsultarCedula,
}) {
  const navigate = useNavigate()
  const sevCfg =
    ALERTA_SEVERIDADES[alerta.severidad] ?? ALERTA_SEVERIDADES.tramite

  return (
    <article
      className={cn(
        'flex flex-col justify-between rounded-[var(--radius-lg)] border border-l-4 p-5 transition-all duration-300',
        sevCfg.cardSurfaceClass,
        sevCfg.borderLeftClass,
      )}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge dotClassName={sevCfg.dotClass} className={sevCfg.badgeClass}>
              {sevCfg.label}
            </Badge>
            <span className="text-xs font-semibold text-ink-secondary">
              {alerta.categoria}
            </span>
          </div>

          <span
            className={cn(
              'font-mono text-xs font-semibold tabular-nums',
              sevCfg.accentTextClass,
            )}
          >
            {alerta.contadorTexto}
          </span>
        </div>

        <div>
          <h3 className="text-base font-semibold leading-snug text-ink">
            {alerta.titulo}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
            {alerta.detalle}
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] border border-edge bg-surface/85 px-3.5 py-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-ink">
              {alerta.nombreCompleto}
            </span>
            {alerta.cedula && alerta.cedula !== '—' && (
              <button
                type="button"
                onClick={() => onConsultarCedula(alerta.cedula)}
                className="font-mono font-semibold tabular-nums text-accent hover:underline"
              >
                {alerta.cedula}
              </button>
            )}
          </div>
          <p className="mt-1 text-ink-secondary">{alerta.programa}</p>
        </div>

        <p className="text-xs font-medium text-ink-secondary">
          {alerta.referenciaNormativa}
          {alerta.atendida && alerta.fechaAtencion
            ? ` · Atendida el ${alerta.fechaAtencion}`
            : ''}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-edge pt-3.5">
        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate(alerta.rutaDestino)}
        >
          <span>Gestionar</span>
          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => onToggleAtendida(alerta.id)}
        >
          {alerta.atendida ? (
            <>
              <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Reabrir</span>
            </>
          ) : (
            <>
              <Check size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Marcar Atendida</span>
            </>
          )}
        </Button>
      </div>
    </article>
  )
}
