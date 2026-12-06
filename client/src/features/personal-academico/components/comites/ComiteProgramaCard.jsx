import { Settings2 } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { cn } from '../../../../utils/cn'
import { CARGOS_COMITE_ART56 } from '../../constants/personalAcademicoConstants'
import { getApellidosYNombres } from '../../utils/personalAcademicoSelectors'
import { PersonaAvatar } from '../shared/PersonaAvatar'

function IntegranteField({ label, value, mono = false }) {
  return (
    <div className="min-w-0 space-y-0.5">
      <span className="block text-xs font-medium tracking-wide text-ink-muted uppercase">
        {label}
      </span>
      <span
        className={cn(
          'block truncate text-sm font-medium text-ink',
          mono && 'font-mono tabular-nums',
        )}
      >
        {value || 'Por designar'}
      </span>
    </div>
  )
}

export function ComiteProgramaCard({
  programa,
  comite,
  personalById,
  onGestionar,
}) {
  const integrantes = CARGOS_COMITE_ART56.map((cargo) => {
    const memberId = comite?.[cargo.key] ?? ''
    const member = memberId ? (personalById.get(memberId) ?? null) : null
    return {
      cargoKey: cargo.key,
      cargoLabel: cargo.label,
      member,
    }
  })

  const totalConformados = integrantes.filter((item) =>
    Boolean(item.member),
  ).length
  const estaConformado = totalConformados === 3

  return (
    <Card className="overflow-hidden shadow-xs">
      <Card.Header className="flex-row flex-wrap items-center justify-between gap-3 border-b border-edge bg-surface-subtle/40 px-4 py-3.5">
        <div className="min-w-0 space-y-1">
          <Card.Title className="font-serif text-base font-semibold text-ink sm:text-lg">
            {programa}
          </Card.Title>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <span className="font-medium text-ink-muted">
              Consejo de Núcleo — Artículo 57
            </span>
            <span
              className={cn(
                'font-medium',
                estaConformado ? 'text-success' : 'text-warning',
              )}
            >
              {estaConformado
                ? 'Conformado — 3 integrantes'
                : 'Pendiente por completar'}
            </span>
          </div>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => onGestionar(programa)}
          className="shrink-0"
        >
          <Settings2 size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Gestionar Comité</span>
        </Button>
      </Card.Header>

      <Card.Content className="divide-y divide-edge p-0">
        {integrantes.map(({ cargoKey, cargoLabel, member }) => (
          <div
            key={cargoKey}
            className="flex items-center gap-4 px-4 py-3 transition-colors duration-100 hover:bg-surface-subtle/30"
          >
            <PersonaAvatar person={member} size="sm" />

            <div className="grid min-w-0 flex-1 grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-4">
              <IntegranteField label="Rol en el Comité" value={cargoLabel} />
              <IntegranteField
                label="Cédula"
                value={member?.cedula ?? '—'}
                mono
              />
              <IntegranteField
                label="Docente"
                value={member ? getApellidosYNombres(member) : 'Por designar'}
              />
              <IntegranteField
                label="Grado Académico"
                value={member?.gradoAcademico ?? '—'}
              />
            </div>
          </div>
        ))}
      </Card.Content>
    </Card>
  )
}
