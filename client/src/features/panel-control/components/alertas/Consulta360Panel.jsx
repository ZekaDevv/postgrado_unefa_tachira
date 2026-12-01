import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  ShieldAlert,
  UserCheck,
} from 'lucide-react'
import { useNavigate } from 'react-router'
import { Badge } from '../../../../components/ui/Badge'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { Label } from '../../../../components/ui/Label'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { cn } from '../../../../utils/cn'
import {
  ALERTA_SEVERIDADES,
  CONSULTA_360_FILTROS,
} from '../../constants/panelControlConstants'

const INITIAL_VISIBLE_LIMIT = 4

export function Consulta360Panel({
  searchQuery,
  onSearchChange,
  onClearSearch,
  quickFilter,
  onQuickFilterChange,
  conteos,
  perfiles,
  mostrarTodos,
  onToggleMostrarTodos,
}) {
  const navigate = useNavigate()
  const hasSearch = searchQuery.trim().length > 0
  const showExpandButton =
    !hasSearch &&
    quickFilter === 'todos' &&
    perfiles.length > INITIAL_VISIBLE_LIMIT

  const perfilesVisibles =
    showExpandButton && !mostrarTodos
      ? perfiles.slice(0, INITIAL_VISIBLE_LIMIT)
      : perfiles

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-edge px-6 py-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink">
            Consulta Rápida Unificada 360°
          </h2>
          <p className="mt-1 text-xs text-ink-secondary">
            Cruce inmediato de trayectoria académica, proyecto de investigación,
            tutor asignado, jurado y alertas por participante.
          </p>
        </div>

        <div className="w-full lg:max-w-md">
          <Label
            htmlFor="consulta-360-input"
            className="mb-1.5 block text-xs font-semibold text-ink-secondary"
          >
            Buscar por cédula, nombre, expediente o proyecto
          </Label>
          <SearchInput
            id="consulta-360-input"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            onClear={onClearSearch}
            placeholder="Ej. V-20.114.875, Elena Vivas o INV-2025-007"
            className="w-full"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge bg-surface-subtle/50 px-6 py-3">
        <div
          role="group"
          aria-label="Filtros rápidos de consulta 360"
          className="flex flex-wrap items-center gap-2"
        >
          {CONSULTA_360_FILTROS.map((filtro) => {
            const active = quickFilter === filtro.id
            const count = conteos[filtro.id] ?? 0
            return (
              <button
                key={filtro.id}
                type="button"
                aria-pressed={active}
                onClick={() => onQuickFilterChange(filtro.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-[var(--radius-md)] border px-3 py-1.5 text-xs font-semibold transition-all duration-200',
                  active
                    ? 'border-brand bg-brand text-on-brand shadow-xs'
                    : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-hover hover:text-ink',
                )}
              >
                <span>{filtro.label}</span>
                <span
                  className={cn(
                    'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-[11px] tabular-nums',
                    active
                      ? 'bg-on-brand/20 text-on-brand'
                      : 'bg-surface-subtle text-ink',
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <span className="font-mono text-xs tabular-nums text-ink-secondary">
          {perfiles.length} expediente(s)
        </span>
      </div>

      {perfilesVisibles.length === 0 ? (
        <div className="px-6 py-10 text-center text-sm text-ink-secondary">
          No se encontraron expedientes que coincidan con la búsqueda o filtro
          seleccionado.
        </div>
      ) : (
        <div className="p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {perfilesVisibles.map((perfil) => {
              const sevCfg = perfil.severidadPrincipal
                ? ALERTA_SEVERIDADES[perfil.severidadPrincipal]
                : null

              return (
                <article
                  key={perfil.id}
                  className={cn(
                    'flex flex-col justify-between rounded-[var(--radius-lg)] border border-edge bg-surface p-4 transition-all duration-200 hover:border-edge-strong',
                    sevCfg && `border-l-4 ${sevCfg.borderLeftClass}`,
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-ink">
                          {perfil.nombreCompleto}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs tabular-nums text-ink-secondary">
                          {perfil.cedula} · {perfil.expediente}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge className="border-edge-strong bg-surface-subtle text-ink">
                          {perfil.condicionAcademica}
                        </Badge>
                        {perfil.conAlertas && sevCfg && (
                          <Badge
                            icon={ShieldAlert}
                            className={sevCfg.badgeClass}
                          >
                            {perfil.alertasActivas.length} alerta
                            {perfil.alertasActivas.length === 1 ? '' : 's'}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3 py-2.5 text-xs">
                      <div className="col-span-2">
                        <span className="text-ink-secondary">Programa: </span>
                        <span className="font-semibold text-ink">
                          {perfil.programa}
                        </span>
                      </div>
                      <div>
                        <span className="text-ink-secondary">Cohorte: </span>
                        <span className="font-mono font-semibold tabular-nums text-ink">
                          {perfil.cohorte}
                        </span>
                      </div>
                      <div>
                        <span className="text-ink-secondary">Índice: </span>
                        <span className="font-mono font-semibold tabular-nums text-ink">
                          {perfil.indiceAcademico !== null
                            ? `${perfil.indiceAcademico.toFixed(2).replace('.', ',')} / 20`
                            : 'Sin registro'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-start gap-2 text-ink">
                        <BookOpen
                          size={14}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-accent"
                        />
                        <div className="min-w-0">
                          <p className="line-clamp-2 font-medium text-ink">
                            {perfil.investigacion.titulo}
                          </p>
                          <p className="mt-0.5 text-ink-secondary">
                            {perfil.investigacion.lineaInvestigacion} ·{' '}
                            <span className="font-semibold text-ink">
                              {perfil.investigacion.estado}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-ink-secondary">
                        <span className="inline-flex items-center gap-1.5">
                          <UserCheck
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                            className="shrink-0"
                          />
                          <span>
                            Tutor:{' '}
                            <strong className="font-medium text-ink">
                              {perfil.tutor.nombreCompleto}
                            </strong>
                          </span>
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <GraduationCap
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                            className="shrink-0"
                          />
                          <span>{perfil.juradoDefensa.resumen}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-edge pt-3">
                    {!perfil.soloEnInvestigacion && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => navigate(perfil.rutaParticipante)}
                      >
                        <span>Trayectoria</span>
                        <ArrowUpRight
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Button>
                    )}
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => navigate(perfil.rutaPrincipal)}
                    >
                      <span>Abrir Expediente</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>

          {showExpandButton && (
            <div className="mt-4 flex justify-center">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onToggleMostrarTodos((prev) => !prev)}
              >
                {mostrarTodos
                  ? 'Mostrar vista compacta'
                  : `Ver los ${perfiles.length} participantes`}
              </Button>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}
