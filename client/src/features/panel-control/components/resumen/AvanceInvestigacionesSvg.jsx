import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { buildRutaConPrograma } from '../../utils/panelControlNavigation'

export function AvanceInvestigacionesSvg({
  etapas,
  isAnimated,
  programaSeleccionado,
}) {
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="avance-investigaciones-heading"
      className="flex h-full w-full min-w-0 flex-col justify-between rounded-[var(--radius-lg)] border border-edge bg-surface p-6"
    >
      <h2
        id="avance-investigaciones-heading"
        className="font-serif text-[1.25rem] font-semibold tracking-tight text-ink"
      >
        Avance de Investigaciones
      </h2>

      <div className="mt-5 space-y-2">
        {etapas.map((etapa) => {
          const widthValue =
            etapa.cantidad === 0
              ? '0%'
              : `${isAnimated ? etapa.porcentajeAncho : 0}%`

          return (
            <button
              key={etapa.id}
              type="button"
              onClick={() =>
                navigate(buildRutaConPrograma(etapa.ruta, programaSeleccionado))
              }
              className="group flex w-full items-center gap-3 rounded-[var(--radius-md)] px-2.5 py-2.5 text-left transition-colors duration-150 hover:bg-surface-subtle"
            >
              <span className="w-40 shrink-0 text-sm font-medium text-ink sm:w-44">
                {etapa.label}
              </span>

              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface-hover">
                <div
                  className="h-full rounded-full bg-brand transition-all duration-500 ease-out"
                  style={{ width: widthValue }}
                />
              </div>

              <span className="w-8 shrink-0 text-right font-mono text-sm font-semibold tabular-nums text-ink">
                {etapa.cantidad}
              </span>

              <ArrowRight
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand"
              />
            </button>
          )
        })}
      </div>
    </section>
  )
}
