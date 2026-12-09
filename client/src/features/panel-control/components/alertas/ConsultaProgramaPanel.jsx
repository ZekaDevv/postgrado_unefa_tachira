import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Button } from '../../../../components/ui/Button'
import { Label } from '../../../../components/ui/Label'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { cn } from '../../../../utils/cn'
import { PersonaAvatar } from '../../../personal-academico/components/shared/PersonaAvatar'
import { buildRutaConPrograma } from '../../utils/panelControlNavigation'

export function ConsultaProgramaPanel({
  searchQuery,
  onSearchChange,
  onClearSearch,
  resultados,
  fichaSeleccionada,
  onSelectFicha,
  programaSeleccionado,
}) {
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="consulta-programa-heading"
      className="w-full min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="border-b border-edge px-5 py-4">
        <h2
          id="consulta-programa-heading"
          className="font-serif text-[1.25rem] font-semibold tracking-tight text-ink"
        >
          Consulta Rápida del Programa
        </h2>
      </div>

      <div className="border-b border-edge px-5 py-4">
        <Label
          htmlFor="consulta-programa-input"
          className="mb-1.5 block text-xs font-semibold text-ink-secondary"
        >
          Cédula o nombre
        </Label>
        <SearchInput
          id="consulta-programa-input"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          onClear={onClearSearch}
          placeholder="Buscar participante o docente del programa"
        />
      </div>

      {resultados.length === 0 ? (
        <div className="px-6 py-12 text-center text-sm text-ink-secondary">
          Sin coincidencias en este programa.
        </div>
      ) : (
        <div className="divide-y divide-edge">
          <ul
            aria-label="Coincidencias del programa"
            className="max-h-56 divide-y divide-edge overflow-y-auto"
          >
            {resultados.map((item) => {
              const active = fichaSeleccionada?.id === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectFicha(item.id)}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors duration-150',
                      active
                        ? 'border-l-4 border-l-brand bg-surface-subtle'
                        : 'border-l-4 border-l-transparent hover:bg-surface-subtle/50',
                    )}
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-sm font-semibold leading-snug text-ink">
                        {item.nombreCompleto}
                      </p>
                      <p className="font-mono text-xs tabular-nums text-ink-secondary">
                        {item.cedula} · {item.rolOEstado}
                      </p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap text-xs font-semibold text-brand">
                      {active ? 'Activo' : 'Ver'}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          {fichaSeleccionada && (
            <div className="space-y-4 bg-surface-subtle/30 p-5">
              <div className="flex items-center gap-3.5">
                <PersonaAvatar
                  nombres={fichaSeleccionada.nombres}
                  apellidos={fichaSeleccionada.apellidos}
                  cedula={fichaSeleccionada.cedula}
                  foto={fichaSeleccionada.fotoUrl}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-base font-semibold leading-snug text-ink">
                    {fichaSeleccionada.nombreCompleto}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs tabular-nums text-ink-secondary">
                    {fichaSeleccionada.cedula}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-3 border-t border-edge pt-3.5 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    Rol / Estado
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-ink">
                    {fichaSeleccionada.rolOEstado}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    {fichaSeleccionada.indiceOGradoLabel}
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-ink">
                    {fichaSeleccionada.indiceOGradoValor}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    Trabajo de Investigación
                  </dt>
                  <dd className="mt-0.5 text-sm text-ink">
                    {fichaSeleccionada.trabajoInvestigacion}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    {fichaSeleccionada.tipo === 'participante'
                      ? 'Tutor'
                      : 'Vinculación'}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-ink">
                    {fichaSeleccionada.tutor}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-2 border-t border-edge pt-3.5">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() =>
                    navigate(
                      buildRutaConPrograma(
                        fichaSeleccionada.rutaDestino,
                        fichaSeleccionada.omitPrograma
                          ? null
                          : programaSeleccionado,
                      ),
                    )
                  }
                >
                  <span>
                    {fichaSeleccionada.tipo === 'participante'
                      ? 'Ir al perfil'
                      : 'Ir al directorio'}
                  </span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Button>

                {fichaSeleccionada.rutaSecundaria && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      navigate(
                        buildRutaConPrograma(
                          fichaSeleccionada.rutaSecundaria,
                          programaSeleccionado,
                        ),
                      )
                    }
                  >
                    <span>{fichaSeleccionada.rutaSecundariaLabel}</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
