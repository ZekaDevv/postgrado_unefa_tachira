import { Button } from '../../../../components/ui/Button'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { cn } from '../../../../utils/cn'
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

function FichaCampo({ label, children, mono = false }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
        {label}
      </p>
      <p
        className={cn(
          'mt-0.5 text-sm text-ink',
          mono && 'font-mono tabular-nums',
        )}
      >
        {children}
      </p>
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
      aria-label="Listado de proyectos de investigación"
      className="space-y-3"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-edge bg-surface px-6 py-12 text-center">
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
          const esConsignado = item.estado === 'Proyecto Consignado'

          return (
            <article
              key={item.id}
              className="rounded-[var(--radius-lg)] border border-edge bg-surface p-4 transition-colors duration-150 hover:border-edge-strong"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch">
                <div className="flex flex-col justify-between gap-3 rounded-[var(--radius-md)] bg-surface-subtle/45 p-3.5">
                  <div className="flex items-start gap-3">
                    <PersonAvatar
                      src={item.participante?.fotoUrl}
                      name={`${item.participante?.nombres ?? ''} ${item.participante?.apellidos ?? ''}`.trim()}
                      variant="carnet"
                      size="sm"
                    />
                    <div className="min-w-0 space-y-2">
                      <FichaCampo label="Participante">
                        <span className="font-semibold">
                          {participanteNombre}
                        </span>
                      </FichaCampo>
                      <FichaCampo label="Cédula" mono>
                        {item.participante?.cedula || '—'}
                      </FichaCampo>
                    </div>
                  </div>
                  <FichaCampo label="Programa académico">
                    {item.programa}
                  </FichaCampo>
                </div>

                <div className="flex flex-col justify-between gap-3 rounded-[var(--radius-md)] bg-surface-subtle/45 p-3.5">
                  <FichaCampo label="Título del proyecto">
                    <span className="leading-snug font-medium">
                      {item.titulo}
                    </span>
                  </FichaCampo>
                  <FichaCampo label="Línea de investigación">
                    {item.lineaInvestigacion}
                  </FichaCampo>
                </div>

                <div className="flex flex-col justify-between gap-3 rounded-[var(--radius-md)] bg-surface-subtle/45 p-3.5">
                  <FichaCampo label="Tutor asignado">
                    {formatTutor(item.tutor)}
                  </FichaCampo>
                  <FichaCampo label="Etapa actual">
                    <span
                      className={cn(
                        'font-semibold',
                        esConsignado ? 'text-accent' : 'text-ink',
                      )}
                    >
                      {ETAPA_FORMAL_MAP[item.estado] ?? item.estado}
                    </span>
                  </FichaCampo>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-end gap-2 border-t border-edge pt-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onView(item.id)}
                >
                  Ver ficha
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => onEdit(item)}
                >
                  Editar
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => onCambiarTutor(item)}
                >
                  Cambiar tutor
                </Button>
                {puedeAprobarTema && (
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => onAprobarTema(item)}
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
                  >
                    Consignar proyecto
                  </Button>
                )}
              </div>
            </article>
          )
        })
      )}
    </section>
  )
}
