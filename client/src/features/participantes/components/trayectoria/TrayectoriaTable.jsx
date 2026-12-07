import { AlertTriangle, ArrowUpRight, Eye, Pencil, RotateCcw } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { ProgressBar } from '../../../../components/ui/ProgressBar'
import { cn } from '../../../../utils/cn'
import { REGLAS_NORMATIVAS } from '../../constants/participantesConstants'
import { getApellidosYNombres } from '../../utils/participantesSelectors'
import {
  CondicionBadge,
  IdiomaBadge,
  PermanenciaBadge,
} from '../shared/ParticipanteBadges'

function buildExtraUcCaption(trayectoria) {
  const reconocidas =
    trayectoria.unidadesCreditoReconocidas.internas +
    trayectoria.unidadesCreditoReconocidas.externas
  const acreditadas = trayectoria.unidadesCreditoAcreditadas
  const parts = []
  if (reconocidas > 0) parts.push(`${reconocidas} reconocidas`)
  if (acreditadas > 0) parts.push(`${acreditadas} acreditadas`)
  return parts.join(' · ')
}

export function TrayectoriaTable({
  items,
  hasActiveFilters,
  onResetFilters,
  onView,
  onEdit,
}) {
  const navigate = useNavigate()

  const handleOpenPanelAlertas = (programa) => {
    navigate(
      `/panel-control/alertas-consultas?programa=${encodeURIComponent(programa)}`,
    )
  }

  return (
    <section
      aria-label="Listado de trayectoria académica"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            No se encontraron participantes con los filtros aplicados.
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Ajusta los criterios de búsqueda o restablece los filtros activos.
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
          <table className="w-full min-w-[960px] border-collapse text-left text-sm">
            <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <tr>
                <th className="px-4 py-3">Participante</th>
                <th className="px-4 py-3">Programa y Cohorte</th>
                <th className="px-4 py-3">Avance UC</th>
                <th className="px-4 py-3 text-center">Índice</th>
                <th className="px-4 py-3">Permanencia / Idioma</th>
                <th className="px-4 py-3">Condición</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {items.map((item) => {
                const ucAprobadas = item.trayectoria.unidadesCreditoAprobadas
                const ucMinimas = item._programaCfg.ucMinimas
                const pct = Math.min(
                  100,
                  Math.round((ucAprobadas / ucMinimas) * 100),
                )
                const indice = item.trayectoria.indiceAcademico
                const bajoMinimo =
                  item.condicionAcademica !== 'Egresado' &&
                  indice > 0 &&
                  indice < REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA
                const extraUcCaption = buildExtraUcCaption(item.trayectoria)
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
                      <p className="max-w-[260px] font-medium text-ink">
                        {item.programa}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                        Cohorte {item.cohorte}
                        {item.terminoActual
                          ? ` · Término ${item.terminoActual}`
                          : ''}
                        {item.periodoActual ? ` (${item.periodoActual})` : ''}
                      </p>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <div className="w-32">
                        <div className="flex items-baseline justify-between text-xs tabular-nums">
                          <span className="font-semibold text-ink">
                            {ucAprobadas} / {ucMinimas} UC
                          </span>
                          <span className="text-ink-muted">{pct}%</span>
                        </div>
                        <ProgressBar
                          value={pct}
                          barClassName={pct >= 100 ? 'bg-success' : 'bg-accent'}
                          className="mt-1.5"
                        />
                        {extraUcCaption && (
                          <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
                            {extraUcCaption}
                          </p>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-center align-top tabular-nums">
                      <span
                        className={cn(
                          'text-sm font-semibold',
                          bajoMinimo ? 'text-danger' : 'text-ink',
                        )}
                      >
                        {indice > 0 ? indice.toFixed(2) : '—'}
                      </span>
                      {bajoMinimo && (
                        <span className="mt-0.5 block text-[11px] font-medium text-danger">
                          &lt; 14,50
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3 align-top">
                      <div className="flex flex-col items-start gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <PermanenciaBadge
                            estado={item._permanencia.estado}
                            fechaLimite={item._permanencia.fechaLimite}
                          />
                          {item._permanencia.fechaLimite && (
                            <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                              {item._permanencia.fechaLimite}
                            </span>
                          )}
                        </div>
                        <IdiomaBadge
                          estado={item.trayectoria.idiomaInstrumental.estado}
                          nota={item.trayectoria.idiomaInstrumental.nota}
                        />
                      </div>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <div className="flex flex-col items-start gap-1.5">
                        <CondicionBadge condicion={item.condicionAcademica} />
                        {item._alertas.length > 0 && (
                          <button
                            type="button"
                            onClick={() => handleOpenPanelAlertas(item.programa)}
                            title="Ver alertas de este programa en el Panel de Control"
                            aria-label={`Ver ${item._alertas.length} ${item._alertas.length === 1 ? 'alerta' : 'alertas'} de ${displayName} en Panel de Control`}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] border border-warning-border bg-warning-bg px-2 py-0.5 text-[11px] font-semibold text-warning tabular-nums transition-colors hover:border-warning"
                          >
                            <AlertTriangle
                              size={12}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>
                              {item._alertas.length}{' '}
                              {item._alertas.length === 1
                                ? 'alerta'
                                : 'alertas'}
                            </span>
                            <ArrowUpRight
                              size={12}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-right align-top">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onView(item.id)}
                          aria-label={`Ver ficha de trayectoria de ${displayName}`}
                          title="Ver ficha completa"
                        >
                          <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit(item.id)}
                          aria-label={`Actualizar trayectoria de ${displayName}`}
                          title="Actualizar trayectoria"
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
