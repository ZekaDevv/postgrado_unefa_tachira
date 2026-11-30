import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import { cn } from '../../../../utils/cn'
import {
  CONDICIONES_VINCULACION,
  GRADOS_ACADEMICOS,
  PROCEDENCIAS,
  RECAUDOS_EXTERNOS,
} from '../../constants/personalAcademicoConstants'

export function PersonalPerfilSection({
  form,
  errors,
  onFieldChange,
  onProcedenciaChange,
  onDisponibleChange,
  onRecaudoToggle,
}) {
  return (
    <section aria-labelledby="sec-perfil">
      <div className="mb-3 flex items-center gap-2 border-b border-edge pb-1.5">
        <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-subtle font-mono text-[11px] font-semibold text-brand dark:text-accent">
          2
        </span>
        <h3
          id="sec-perfil"
          className="text-xs font-semibold tracking-wider text-ink uppercase"
        >
          Perfil Académico y Vinculación
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <Label htmlFor="pa-grado" required className="mb-1">
            Grado Académico
          </Label>
          <Select
            id="pa-grado"
            value={form.gradoAcademico}
            onChange={onFieldChange('gradoAcademico')}
          >
            {GRADOS_ACADEMICOS.map((grado) => (
              <option key={grado} value={grado}>
                {grado}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="pa-condicion" required className="mb-1">
            Condición
          </Label>
          <Select
            id="pa-condicion"
            value={form.condicion}
            onChange={onFieldChange('condicion')}
          >
            {CONDICIONES_VINCULACION.map((condicion) => (
              <option key={condicion} value={condicion}>
                {condicion}
              </option>
            ))}
          </Select>
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="pa-titulo" required className="mb-1">
            Título Profesional
          </Label>
          <Input
            id="pa-titulo"
            data-field="tituloProfesional"
            value={form.tituloProfesional}
            onChange={onFieldChange('tituloProfesional')}
            error={Boolean(errors.tituloProfesional)}
            placeholder="Ej. Doctor en Ciencias Gerenciales"
          />
          <FieldError id="err-titulo" message={errors.tituloProfesional} />
        </div>

        <div>
          <span className="mb-1 block text-sm font-medium text-ink">
            Procedencia <span className="text-danger">*</span>
          </span>
          <div
            role="radiogroup"
            aria-label="Procedencia del personal académico"
            className="grid grid-cols-2 gap-2"
          >
            {PROCEDENCIAS.map((option) => {
              const selected = form.procedencia === option
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onProcedenciaChange(option)}
                  className={cn(
                    'flex h-10 items-center justify-center rounded-[var(--radius-md)] border px-3 text-sm font-medium transition-colors duration-150',
                    selected
                      ? 'border-accent bg-accent-subtle font-semibold text-accent'
                      : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                  )}
                >
                  <span>{option}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-end">
          <label className="flex h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm transition-colors duration-150 hover:bg-surface-subtle">
            <span className="font-medium text-ink">
              Disponible para asignaciones
            </span>
            <input
              type="checkbox"
              checked={form.disponible}
              onChange={(event) => onDisponibleChange(event.target.checked)}
              className="h-4 w-4 rounded border-edge-strong accent-accent"
            />
          </label>
        </div>
      </div>

      {form.procedencia === 'Externo' && (
        <div className="mt-3.5 space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/60 p-3.5">
          <div>
            <Label htmlFor="pa-institucion" required className="mb-1">
              Institución de Origen
            </Label>
            <Input
              id="pa-institucion"
              data-field="institucionOrigen"
              value={form.institucionOrigen}
              onChange={onFieldChange('institucionOrigen')}
              error={Boolean(errors.institucionOrigen)}
              placeholder="Ej. Universidad Nacional Experimental del Táchira (UNET)"
            />
            <FieldError
              id="err-institucion"
              message={errors.institucionOrigen}
            />
          </div>

          <div>
            <p className="mb-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Recaudos Obligatorios del Personal Externo{' '}
              <span className="text-danger">*</span>
            </p>
            <div
              data-field="recaudosExterno"
              tabIndex={-1}
              className="grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {RECAUDOS_EXTERNOS.map((recaudo) => {
                const checked = Boolean(form.recaudosExterno[recaudo.key])
                return (
                  <label
                    key={recaudo.key}
                    className={cn(
                      'flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-md)] border px-3 py-2 text-xs transition-colors duration-150',
                      checked
                        ? 'border-edge-strong bg-surface font-medium text-ink'
                        : 'border-edge bg-surface text-ink-secondary hover:bg-surface-subtle',
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onRecaudoToggle(recaudo.key)}
                      className="h-3.5 w-3.5 rounded border-edge-strong accent-accent"
                    />
                    <span>{recaudo.label}</span>
                  </label>
                )
              })}
            </div>
            <FieldError id="err-recaudos" message={errors.recaudosExterno} />
          </div>
        </div>
      )}
    </section>
  )
}
