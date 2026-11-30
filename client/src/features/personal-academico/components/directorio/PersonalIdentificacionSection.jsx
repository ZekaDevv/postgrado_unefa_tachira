import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { cn } from '../../../../utils/cn'
import { CODIGOS_AREA_VENEZUELA } from '../../constants/personalAcademicoConstants'

export function PersonalIdentificacionSection({
  form,
  errors,
  onFieldChange,
  onCedulaNacChange,
  onCedulaNumChange,
  onTelefonoCodChange,
  onTelefonoNumChange,
}) {
  return (
    <section aria-labelledby="sec-identificacion">
      <div className="mb-3 flex items-center gap-2 border-b border-edge pb-1.5">
        <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-subtle font-mono text-[11px] font-semibold text-brand dark:text-accent">
          1
        </span>
        <h3
          id="sec-identificacion"
          className="text-xs font-semibold tracking-wider text-ink uppercase"
        >
          Identificación y Contacto
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <Label htmlFor="pa-cedula-num" required className="mb-1">
            Cédula de Identidad
          </Label>
          <div
            data-field="cedula"
            className={cn(
              'flex h-10 w-full overflow-hidden rounded-[var(--radius-md)] border bg-surface shadow-xs transition-colors duration-150 focus-within:border-accent',
              errors.cedula ? 'border-danger' : 'border-edge-strong',
            )}
          >
            <select
              id="pa-cedula-nac"
              aria-label="Nacionalidad de cédula"
              value={form.cedulaNac}
              onChange={(e) => onCedulaNacChange(e.target.value)}
              className="h-full border-r border-edge-strong bg-surface-subtle px-2.5 font-mono text-sm font-semibold text-ink focus:outline-none"
            >
              <option value="V-">V-</option>
              <option value="E-">E-</option>
            </select>
            <input
              id="pa-cedula-num"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={form.cedulaNum}
              onChange={onCedulaNumChange}
              placeholder="12345678"
              maxLength={8}
              aria-describedby={errors.cedula ? 'err-cedula' : 'help-cedula'}
              className="h-full w-full bg-transparent px-3 font-mono text-sm text-ink tabular-nums placeholder:text-ink-muted focus:outline-none"
            />
          </div>
          {!errors.cedula ? (
            <p id="help-cedula" className="mt-1 text-[11px] text-ink-muted">
              Solo dígitos numéricos (ej. 14892103)
            </p>
          ) : (
            <FieldError id="err-cedula" message={errors.cedula} />
          )}
        </div>

        <div>
          <Label htmlFor="pa-telefono-num" required className="mb-1">
            Teléfono de Contacto
          </Label>
          <div
            data-field="telefono"
            className={cn(
              'flex h-10 w-full overflow-hidden rounded-[var(--radius-md)] border bg-surface shadow-xs transition-colors duration-150 focus-within:border-accent',
              errors.telefono ? 'border-danger' : 'border-edge-strong',
            )}
          >
            <select
              id="pa-telefono-cod"
              aria-label="Código de área o telefonía"
              value={form.telefonoCod}
              onChange={(e) => onTelefonoCodChange(e.target.value)}
              className="h-full border-r border-edge-strong bg-surface-subtle px-2.5 font-mono text-sm font-semibold text-ink focus:outline-none"
            >
              {CODIGOS_AREA_VENEZUELA.map((cod) => (
                <option key={cod} value={cod}>
                  {cod}
                </option>
              ))}
            </select>
            <input
              id="pa-telefono-num"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={form.telefonoNum}
              onChange={onTelefonoNumChange}
              placeholder="7674719"
              maxLength={7}
              aria-describedby={
                errors.telefono ? 'err-telefono' : 'help-telefono'
              }
              className="h-full w-full bg-transparent px-3 font-mono text-sm text-ink tabular-nums placeholder:text-ink-muted focus:outline-none"
            />
          </div>
          {!errors.telefono ? (
            <p id="help-telefono" className="mt-1 text-[11px] text-ink-muted">
              7 dígitos restantes (ej. 7674719)
            </p>
          ) : (
            <FieldError id="err-telefono" message={errors.telefono} />
          )}
        </div>

        <div>
          <Label htmlFor="pa-nombres" required className="mb-1">
            Nombres
          </Label>
          <Input
            id="pa-nombres"
            data-field="nombres"
            value={form.nombres}
            onChange={onFieldChange('nombres')}
            error={Boolean(errors.nombres)}
            placeholder="Ej. Julio César"
          />
          <FieldError id="err-nombres" message={errors.nombres} />
        </div>

        <div>
          <Label htmlFor="pa-apellidos" required className="mb-1">
            Apellidos
          </Label>
          <Input
            id="pa-apellidos"
            data-field="apellidos"
            value={form.apellidos}
            onChange={onFieldChange('apellidos')}
            error={Boolean(errors.apellidos)}
            placeholder="Ej. Méndez"
          />
          <FieldError id="err-apellidos" message={errors.apellidos} />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="pa-correo" required className="mb-1">
            Correo Electrónico
          </Label>
          <Input
            id="pa-correo"
            data-field="correo"
            type="email"
            value={form.correo}
            onChange={onFieldChange('correo')}
            error={Boolean(errors.correo)}
            placeholder="docente@unefa.edu.ve o correo personal"
          />
          <FieldError id="err-correo" message={errors.correo} />
        </div>
      </div>
    </section>
  )
}
