import { Pencil, Plus } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'

export function CohortesTable({
  cohortes,
  onCreateCohorte,
  onEditCohorte,
}) {
  return (
    <section
      aria-label="Cohortes del período del programa"
      className="w-full overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge px-5 py-3.5">
        <h3 className="font-serif text-base font-semibold text-ink">
          Cohortes registradas
        </h3>
        <Button variant="secondary" size="sm" onClick={onCreateCohorte}>
          <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Habilitar Cohorte</span>
        </Button>
      </div>

      {cohortes.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            Este programa no tiene cohortes habilitadas en el período.
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={onCreateCohorte}
            className="mt-4"
          >
            <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Habilitar Cohorte</span>
          </Button>
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <tr>
                <th className="px-5 py-3 whitespace-nowrap">Cohorte</th>
                <th className="px-5 py-3 whitespace-nowrap">
                  Término en Curso
                </th>
                <th className="px-5 py-3 text-center whitespace-nowrap">
                  Participantes Inscritos
                </th>
                <th className="px-5 py-3 text-center whitespace-nowrap">
                  Secciones Asignadas
                </th>
                <th className="px-5 py-3 whitespace-nowrap">Estado</th>
                <th className="px-5 py-3 text-right whitespace-nowrap">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {cohortes.map((coh) => {
                const secciones = coh._seccionesCount ?? 0
                const inscritos = coh._inscritosCount ?? 0

                return (
                  <tr
                    key={coh.id}
                    className="transition-colors duration-100 hover:bg-surface-subtle/45"
                  >
                    <td className="px-5 py-3 font-mono text-sm font-semibold text-ink tabular-nums whitespace-nowrap">
                      Cohorte {coh.codigoCohorte}
                    </td>

                    <td className="px-5 py-3 text-sm text-ink tabular-nums whitespace-nowrap">
                      Término {coh.termino}
                    </td>

                    <td className="px-5 py-3 text-center font-mono text-sm font-semibold text-ink tabular-nums">
                      {inscritos}
                    </td>

                    <td className="px-5 py-3 text-center font-mono text-sm font-semibold text-ink tabular-nums">
                      {secciones}
                    </td>

                    <td className="px-5 py-3 text-sm font-medium text-ink whitespace-nowrap">
                      {coh.estado}
                    </td>

                    <td className="px-5 py-2.5 text-right whitespace-nowrap">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditCohorte(coh)}
                        className="h-8 px-2.5 text-xs whitespace-nowrap"
                      >
                        <Pencil
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>Editar cohorte</span>
                      </Button>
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
