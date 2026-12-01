import { Button } from '../../../../components/ui/Button'
import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../../utils/personFormatters'

const ETAPA_FORMAL_MAP = {
  'Propuesta en Comité': 'Propuesta en comité',
  'Tema Aprobado': 'Tema aprobado',
  'Proyecto en Desarrollo': 'Proyecto en desarrollo',
  'Proyecto Consignado': 'Proyecto consignado',
}

function formatTutor(tutor) {
  if (!tutor) return 'Sin tutor asignado'
  const nombre = getNombreCompleto(tutor)
  return tutor.gradoAcademico ? `${tutor.gradoAcademico} · ${nombre}` : nombre
}

function formatConsignacion(proyecto) {
  const paginas = Number(proyecto?.paginas ?? 0)
  const ejemplares = Number(proyecto?.ejemplaresConsignados ?? 0)
  if (ejemplares <= 0 && !proyecto?.fechaConsignacionProyecto) {
    return 'Sin consignar'
  }
  const pagText = paginas === 1 ? '1 página' : `${paginas} páginas`
  const ejemText =
    ejemplares === 1
      ? '1 ejemplar anillado'
      : `${ejemplares} ejemplares anillados`
  return `${pagText} · ${ejemText}`
}

function FichaDato({ label, children, mono = false }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
        {label}
      </p>
      <div
        className={
          mono
            ? 'mt-0.5 font-mono text-xs text-ink tabular-nums'
            : 'mt-0.5 text-sm text-ink'
        }
      >
        {children}
      </div>
    </div>
  )
}

export function ProyectosTabla({
  items,
  hasActiveFilters,
  onResetFilters,
  onView,
  onEdit,
  onCambiarTutor,
  onAprobarTema,
  onConsignarProyecto,
}) {
  return (
    <section
      aria-label="Fichas administrativas de proyectos de investigación"
      className="space-y-3"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center border border-edge bg-surface px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            No se encontraron proyectos con los filtros aplicados.
          </p>
          {hasActiveFilters && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onResetFilters}
              className="mt-3"
            >
              Limpiar filtros
            </Button>
          )}
        </div>
      ) : (
        items.map((item) => {
          const participanteNombre = getApellidosYNombres(item.participante)
          const puedeAprobarTema = item.estado === 'Propuesta en Comité'
          const puedeConsignar =
            item.estado === 'Tema Aprobado' ||
            item.estado === 'Proyecto en Desarrollo'

          return (
            <article
              key={item.id}
              className="border border-edge bg-surface p-4 transition-colors duration-150 hover:border-edge-strong sm:p-5"
            >
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-3">
                  <FichaDato label="Cédula" mono>
                    {item.participante?.cedula || '—'}
                  </FichaDato>
                  <FichaDato label="Participante">
                    <span className="font-semibold text-ink">
                      {participanteNombre}
                    </span>
                  </FichaDato>
                  <FichaDato label="Programa Académico">
                    <span className="text-xs text-ink-secondary">
                      {item.programa}
                    </span>
                  </FichaDato>
                </div>

                <div className="space-y-3 lg:col-span-4 lg:border-l lg:border-edge lg:pl-5">
                  <FichaDato label="Título del Proyecto">
                    <span className="leading-snug font-medium text-ink">
                      {item.titulo}
                    </span>
                  </FichaDato>
                  <FichaDato label="Línea de Investigación">
                    <span className="text-xs text-ink-secondary">
                      {item.lineaInvestigacion}
                    </span>
                  </FichaDato>
                  <FichaDato label="Modalidad">
                    <span className="text-xs text-ink-secondary">
                      {item.modalidadMetodologica || 'Investigación de Campo'}
                    </span>
                  </FichaDato>
                </div>

                <div className="space-y-3 lg:col-span-3 lg:border-l lg:border-edge lg:pl-5">
                  <FichaDato label="Tutor Asignado">
                    <span className="text-xs text-ink">
                      {formatTutor(item.tutor)}
                    </span>
                  </FichaDato>
                  <FichaDato label="Etapa Actual">
                    <span className="text-xs font-semibold text-ink">
                      {ETAPA_FORMAL_MAP[item.estado] ?? item.estado}
                    </span>
                  </FichaDato>
                  <FichaDato label="Consignación">
                    <span className="text-xs text-ink-secondary tabular-nums">
                      {formatConsignacion(item.proyecto)}
                    </span>
                  </FichaDato>
                </div>

                <div className="flex flex-col justify-between gap-2 border-t border-edge pt-3 lg:col-span-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                  <div className="flex flex-col gap-1.5">
                    <p className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                      Acciones
                    </p>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => onView(item.id)}
                      className="w-full justify-start"
                    >
                      Ver ficha
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => onEdit(item)}
                      className="w-full justify-start"
                    >
                      Editar
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => onCambiarTutor(item)}
                      className="w-full justify-start"
                    >
                      Cambiar tutor
                    </Button>
                    {puedeAprobarTema && (
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => onAprobarTema(item)}
                        className="w-full justify-start"
                      >
                        Aprobar tema
                      </Button>
                    )}
                    {puedeConsignar && (
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => onConsignarProyecto(item)}
                        className="w-full justify-start"
                      >
                        Consignar proyecto
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )
        })
      )}
    </section>
  )
}
