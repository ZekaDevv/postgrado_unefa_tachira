import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import {
  INVESTIGACION_PATHS,
  PARTICIPANTES_PATHS,
  PERSONAL_ACADEMICO_PATHS,
} from '../../../layout/constants/navigation'
import { buildRutaConPrograma } from '../../utils/panelControlNavigation'

export function MetricasFilaGrid({ metricas, programaSeleccionado }) {
  const navigate = useNavigate()

  const items = [
    {
      id: 'participantes',
      label: 'Participantes Activos',
      valor: metricas.participantesActivos,
      ruta: PARTICIPANTES_PATHS.trayectoriaAcademica,
      params: { estado: 'Activo' },
    },
    {
      id: 'indice',
      label: 'Índice Promedio',
      valor: metricas.indicePromedio,
      ruta: PARTICIPANTES_PATHS.trayectoriaAcademica,
      params: {},
    },
    {
      id: 'tutores',
      label: 'Tutores Disponibles',
      valor: metricas.tutoresDisponibles,
      ruta: PERSONAL_ACADEMICO_PATHS.asignacionesCarga,
      params: { filtro: 'tutores' },
    },
    {
      id: 'trabajos',
      label: 'Trabajos de Investigación',
      valor: metricas.trabajosInvestigacion,
      ruta: INVESTIGACION_PATHS.proyectosLineas,
      params: { alcance: 'todos' },
    },
  ]

  return (
    <section
      aria-label="Indicadores del programa"
      className="grid w-full grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-4"
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() =>
            navigate(
              buildRutaConPrograma(
                item.ruta,
                programaSeleccionado,
                item.params,
              ),
            )
          }
          className="group flex flex-col justify-between bg-surface px-5 py-4 text-left transition-colors duration-150 hover:bg-surface-subtle/70"
        >
          <div className="flex w-full items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              {item.label}
            </span>
            <ArrowRight
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand"
            />
          </div>
          <span className="mt-2 font-sans text-3xl font-bold tabular-nums tracking-tight text-ink">
            {item.valor}
          </span>
        </button>
      ))}
    </section>
  )
}
