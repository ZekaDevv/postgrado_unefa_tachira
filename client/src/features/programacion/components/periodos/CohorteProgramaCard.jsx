import {
  BookOpen,
  BookPlus,
  GraduationCap,
  Layers,
  Pencil,
  Plus,
} from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { formatDateVe } from '../../utils/programacionFormHelpers'
import { AlertaSeccionBadge, EstadoCohorteBadge } from './ProgramacionBadges'

export function CohorteProgramaCard({
  programa,
  cohortes,
  onCreateCohorte,
  onEditCohorte,
  onVerOfertaCohorte,
  onOfertarSeccionParaCohorte,
}) {
  return (
    <Card className="overflow-hidden shadow-xs">
      <Card.Header className="flex-row flex-wrap items-center justify-between gap-3 border-b border-edge bg-surface-subtle/50 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-brand dark:text-accent"
          >
            <GraduationCap size={16} strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-ink-secondary">
                {programa.id}
              </span>
              <Card.Title className="font-serif text-base font-semibold text-ink">
                {programa.nombre}
              </Card.Title>
            </div>
            <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
              Mínimo curricular: {programa.ucMinimas} UC
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-edge bg-surface px-2.5 py-1 text-xs font-medium text-ink tabular-nums">
            <Layers
              size={13}
              strokeWidth={1.75}
              aria-hidden="true"
              className="text-accent"
            />
            <span>
              {cohortes.length}{' '}
              {cohortes.length === 1 ? 'cohorte' : 'cohortes'}
            </span>
          </span>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => onCreateCohorte(programa.id)}
          >
            <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Habilitar Cohorte</span>
          </Button>
        </div>
      </Card.Header>

      <Card.Content className="p-0">
        {cohortes.length === 0 ? (
          <div className="px-5 py-6 text-center text-xs text-ink-muted">
            Este programa no tiene cohortes habilitadas en el período actual.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-edge bg-surface-subtle/30 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                  <th scope="col" className="px-4 py-2 whitespace-nowrap">
                    Cohorte
                  </th>
                  <th scope="col" className="px-4 py-2 whitespace-nowrap">
                    Término
                  </th>
                  <th scope="col" className="px-4 py-2 whitespace-nowrap">
                    Apertura
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-2 text-center whitespace-nowrap"
                  >
                    Cupo Ref.
                  </th>
                  <th scope="col" className="px-4 py-2 whitespace-nowrap">
                    Secciones en Oferta
                  </th>
                  <th scope="col" className="px-4 py-2 whitespace-nowrap">
                    Estado
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-right whitespace-nowrap"
                  >
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-edge">
                {cohortes.map((coh) => {
                  const sinOferta =
                    coh.estado === 'En Escolaridad' && coh._seccionesCount === 0
                  return (
                    <tr
                      key={coh.id}
                      className="transition-colors duration-100 hover:bg-surface-subtle/40"
                    >
                      <td className="px-4 py-2.5 align-top whitespace-nowrap">
                        <span className="font-mono font-semibold text-ink tabular-nums">
                          {coh.codigoCohorte}
                        </span>
                        <p className="font-mono text-[11px] text-ink-muted">
                          {coh.id}
                        </p>
                      </td>

                      <td className="px-4 py-2.5 align-top text-sm font-medium text-ink tabular-nums">
                        Término {coh.termino}
                      </td>

                      <td className="px-4 py-2.5 align-top font-mono text-xs text-ink-secondary tabular-nums">
                        {formatDateVe(coh.fechaApertura)}
                      </td>

                      <td className="px-3 py-2.5 text-center align-top font-mono text-sm font-semibold text-ink tabular-nums">
                        {coh.cupoReferencial}
                      </td>

                      <td className="px-4 py-2.5 align-top">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-ink tabular-nums">
                            {coh._seccionesCount}
                          </span>
                          {sinOferta && (
                            <AlertaSeccionBadge
                              severity="warning"
                              label="Sin secciones"
                              detail="Cohorte en escolaridad sin secciones activas en oferta."
                            />
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-2.5 align-top whitespace-nowrap">
                        <EstadoCohorteBadge estado={coh.estado} />
                      </td>

                      <td className="px-4 py-2 text-right align-top whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEditCohorte(coh)}
                            aria-label={`Editar cohorte ${coh.codigoCohorte} de ${coh.programaId}`}
                            className="h-8 px-2 text-xs"
                          >
                            <Pencil
                              size={13}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>Editar</span>
                          </Button>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onVerOfertaCohorte(coh.id)}
                            className="h-8 px-2 text-xs"
                          >
                            <BookOpen
                              size={13}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>Ver Oferta</span>
                          </Button>

                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => onOfertarSeccionParaCohorte(coh.id)}
                            className="h-8 px-2.5 text-xs"
                          >
                            <BookPlus
                              size={13}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>+ Sección</span>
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
      </Card.Content>
    </Card>
  )
}
