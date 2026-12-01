import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '../../../../utils/cn'
import {
  INVESTIGACION_PATHS,
  PARTICIPANTES_PATHS,
  PERSONAL_ACADEMICO_PATHS,
} from '../../../layout/constants/navigation'

export function MetricasClaveGrid({ resumen, className }) {
  const cards = [
    {
      id: 'participantes-activos',
      label: 'Participantes Activos',
      valor: resumen.participantesActivos,
      detalle: `${resumen.participantesEscolaridad} en escolaridad · ${resumen.participantesSoloTesis} solo tesis`,
      enlaceLabel: 'Trayectoria',
      enlacePath: PARTICIPANTES_PATHS.trayectoriaAcademica,
    },
    {
      id: 'personal-academico-activo',
      label: 'Personal Académico Activo',
      valor: resumen.personalDocenteActivo,
      detalle: `${resumen.tutoresDisponibles} tutores habilitados`,
      enlaceLabel: 'Directorio',
      enlacePath: PERSONAL_ACADEMICO_PATHS.directorio,
    },
    {
      id: 'investigaciones-en-curso',
      label: 'Investigaciones en Curso',
      valor: resumen.investigacionesEnCurso,
      detalle: `${resumen.investigacionesPorEtapa.proyectos} proyectos · ${resumen.investigacionesPorEtapa.revisiones} revisiones`,
      enlaceLabel: 'Proyectos',
      enlacePath: INVESTIGACION_PATHS.proyectosLineas,
    },
    {
      id: 'defensas-evaluadas',
      label: 'Defensas Evaluadas',
      valor: resumen.defensasEvaluadas,
      detalle: `${resumen.defensasAprobadas} aprobadas · ${resumen.defensasProgramadas} programadas`,
      enlaceLabel: 'Defensas',
      enlacePath: INVESTIGACION_PATHS.defensasVeredictos,
    },
  ]

  return (
    <section
      aria-label="Indicadores clave institucionales"
      className={cn(
        'grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-edge sm:grid-cols-2',
        className,
      )}
    >
      {cards.map((item) => (
        <article
          key={item.id}
          className="flex flex-col justify-between bg-surface p-6 transition-colors duration-150 hover:bg-surface-subtle/50"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {item.label}
            </span>

            <Link
              to={item.enlacePath}
              className="inline-flex shrink-0 items-center gap-1 rounded-[var(--radius-xs)] text-xs font-medium text-ink-muted transition-colors duration-150 hover:text-accent"
            >
              <span>{item.enlaceLabel}</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6">
            <p className="font-sans text-4xl font-semibold tabular-nums tracking-tight text-ink">
              {item.valor}
            </p>
            <p className="mt-1.5 text-xs tabular-nums text-ink-secondary">
              {item.detalle}
            </p>
          </div>
        </article>
      ))}
    </section>
  )
}
