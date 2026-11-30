import { Check } from 'lucide-react'
import { FieldError } from '../../../../components/ui/FieldError'
import { cn } from '../../../../utils/cn'
import {
  LINEAS_INVESTIGACION_UNEFA,
  PROGRAMAS_POSTGRADO,
  ROLES_ACADEMICOS,
} from '../../constants/personalAcademicoConstants'

export function PersonalAdscripcionSection({ form, errors, onArrayToggle }) {
  return (
    <section aria-labelledby="sec-adscripcion">
      <div className="mb-3 flex items-center gap-2 border-b border-edge pb-1.5">
        <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-subtle font-mono text-[11px] font-semibold text-brand dark:text-accent">
          3
        </span>
        <h3
          id="sec-adscripcion"
          className="text-xs font-semibold tracking-wider text-ink uppercase"
        >
          Adscripción y Roles
        </h3>
      </div>

      <div className="space-y-4">
        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Programas de Postgrado Adscritos{' '}
            <span className="text-danger">*</span>
          </p>
          <div
            data-field="programas"
            tabIndex={-1}
            className="grid grid-cols-1 gap-2 sm:grid-cols-2"
          >
            {PROGRAMAS_POSTGRADO.map((programa) => {
              const selected = form.programas.includes(programa)
              return (
                <label
                  key={programa}
                  className={cn(
                    'flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-md)] border px-3 py-2 text-xs transition-colors duration-150',
                    selected
                      ? 'border-accent bg-accent-subtle/60 font-medium text-ink'
                      : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => onArrayToggle('programas', programa)}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-edge-strong accent-accent"
                  />
                  <span className="leading-snug">{programa}</span>
                </label>
              )
            })}
          </div>
          <FieldError id="err-programas" message={errors.programas} />
        </div>

        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Roles Habilitados <span className="text-danger">*</span>
          </p>
          <div
            data-field="roles"
            tabIndex={-1}
            className="flex flex-wrap gap-2"
          >
            {ROLES_ACADEMICOS.map((rol) => {
              const selected = form.roles.includes(rol)
              return (
                <button
                  key={rol}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onArrayToggle('roles', rol)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                    selected
                      ? 'border-accent bg-accent-subtle font-semibold text-accent'
                      : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                  )}
                >
                  {selected && (
                    <Check size={13} strokeWidth={2} aria-hidden="true" />
                  )}
                  <span>{rol}</span>
                </button>
              )
            })}
          </div>
          <FieldError id="err-roles" message={errors.roles} />
        </div>

        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Líneas Oficiales de Investigación (UNEFA Táchira){' '}
            <span className="text-danger">*</span>
          </p>
          <div
            data-field="lineasInvestigacion"
            tabIndex={-1}
            className="grid grid-cols-1 gap-2 sm:grid-cols-2"
          >
            {LINEAS_INVESTIGACION_UNEFA.map((linea) => {
              const selected = form.lineasInvestigacion.includes(linea)
              return (
                <label
                  key={linea}
                  className={cn(
                    'flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-md)] border px-3 py-2 text-xs transition-colors duration-150',
                    selected
                      ? 'border-accent bg-accent-subtle/60 font-medium text-ink'
                      : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() =>
                      onArrayToggle('lineasInvestigacion', linea)
                    }
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-edge-strong accent-accent"
                  />
                  <span className="leading-snug">{linea}</span>
                </label>
              )
            })}
          </div>
          <FieldError id="err-lineas" message={errors.lineasInvestigacion} />
        </div>
      </div>
    </section>
  )
}
