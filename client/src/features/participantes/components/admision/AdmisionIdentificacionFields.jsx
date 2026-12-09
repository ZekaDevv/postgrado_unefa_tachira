import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { PhotoUploadField } from '../../../../components/ui/PhotoUploadField'
import { Select } from '../../../../components/ui/Select'
import { cn } from '../../../../utils/cn'
import { ORIGENES_TITULO } from '../../constants/participantesConstants'
import {
  CEDULA_PREFIJOS,
  TELEFONO_CODIGOS,
} from '../../utils/admisionFormHelpers'

export function AdmisionIdentificacionFields({ form, errors, onUpdateField }) {
  const isPasaporte = form.cedulaPrefijo === 'P-'

  const handleCedulaNumChange = (event) => {
    const raw = event.target.value
    const cleaned = isPasaporte
      ? raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 12)
      : raw.replace(/\D/g, '').slice(0, 8)
    onUpdateField('cedulaNumero', cleaned)
  }

  const handleTelefonoNumChange = (event) => {
    const cleaned = event.target.value.replace(/\D/g, '').slice(0, 7)
    onUpdateField('telefonoNumero', cleaned)
  }

  return (
    <>
      <fieldset className="space-y-3">
        <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          Identificación y Contacto
        </legend>

        <PhotoUploadField
          value={form.fotoUrl}
          name={`${form.nombres} ${form.apellidos}`.trim()}
          onChange={(dataUrl) => onUpdateField('fotoUrl', dataUrl)}
          label="Fotografía del participante"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <Label htmlFor="adm-cedula-num" required className="mb-1">
              Cédula de identidad
            </Label>
            <div
              className={cn(
                'flex h-10 w-full overflow-hidden rounded-[var(--radius-md)] border bg-surface shadow-xs transition-colors duration-150 focus-within:border-accent',
                errors.cedula ? 'border-danger' : 'border-edge-strong',
              )}
            >
              <select
                id="adm-cedula-prefijo"
                aria-label="Prefijo de cédula o documento"
                value={form.cedulaPrefijo}
                onChange={(e) => {
                  const nextPrefijo = e.target.value
                  onUpdateField('cedulaPrefijo', nextPrefijo)
                  if (nextPrefijo !== 'P-') {
                    onUpdateField(
                      'cedulaNumero',
                      String(form.cedulaNumero ?? '')
                        .replace(/\D/g, '')
                        .slice(0, 8),
                    )
                  }
                }}
                className="h-full border-r border-edge-strong bg-surface-subtle px-2.5 font-mono text-sm font-semibold text-ink focus:outline-none"
              >
                {CEDULA_PREFIJOS.map((prefijo) => (
                  <option key={prefijo} value={prefijo}>
                    {prefijo}
                  </option>
                ))}
              </select>
              <input
                id="adm-cedula-num"
                type="text"
                inputMode={isPasaporte ? 'text' : 'numeric'}
                value={form.cedulaNumero}
                onChange={handleCedulaNumChange}
                placeholder={isPasaporte ? 'AB123456' : '21482910'}
                maxLength={isPasaporte ? 12 : 8}
                aria-invalid={Boolean(errors.cedula)}
                className="h-full w-full bg-transparent px-3 font-mono text-sm text-ink tabular-nums placeholder:text-ink-muted focus:outline-none"
              />
            </div>
            <FieldError message={errors.cedula} iconSize={12} />
          </div>

          <div>
            <Label htmlFor="adm-nombres" required className="mb-1">
              Nombres
            </Label>
            <Input
              id="adm-nombres"
              value={form.nombres}
              error={Boolean(errors.nombres)}
              onChange={(e) => onUpdateField('nombres', e.target.value)}
              placeholder="Ej. Mariana Alejandra"
            />
            <FieldError message={errors.nombres} iconSize={12} />
          </div>

          <div>
            <Label htmlFor="adm-apellidos" required className="mb-1">
              Apellidos
            </Label>
            <Input
              id="adm-apellidos"
              value={form.apellidos}
              error={Boolean(errors.apellidos)}
              onChange={(e) => onUpdateField('apellidos', e.target.value)}
              placeholder="Ej. Rivas Chacón"
            />
            <FieldError message={errors.apellidos} iconSize={12} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="adm-telefono-num" className="mb-1">
              Teléfono
            </Label>
            <div
              className={cn(
                'flex h-10 w-full overflow-hidden rounded-[var(--radius-md)] border bg-surface shadow-xs transition-colors duration-150 focus-within:border-accent',
                errors.telefono ? 'border-danger' : 'border-edge-strong',
              )}
            >
              <select
                id="adm-telefono-cod"
                aria-label="Código de operadora o área"
                value={form.telefonoCodigo}
                onChange={(e) =>
                  onUpdateField('telefonoCodigo', e.target.value)
                }
                className="h-full border-r border-edge-strong bg-surface-subtle px-2.5 font-mono text-sm font-semibold text-ink focus:outline-none"
              >
                {TELEFONO_CODIGOS.map((cod) => (
                  <option key={cod} value={cod}>
                    {cod}-
                  </option>
                ))}
              </select>
              <input
                id="adm-telefono-num"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={form.telefonoNumero}
                onChange={handleTelefonoNumChange}
                placeholder="7321840"
                maxLength={7}
                aria-invalid={Boolean(errors.telefono)}
                className="h-full w-full bg-transparent px-3 font-mono text-sm text-ink tabular-nums placeholder:text-ink-muted focus:outline-none"
              />
            </div>
            <FieldError message={errors.telefono} iconSize={12} />
          </div>

          <div>
            <Label htmlFor="adm-correo" className="mb-1">
              Correo electrónico
            </Label>
            <Input
              id="adm-correo"
              type="email"
              value={form.correo}
              error={Boolean(errors.correo)}
              onChange={(e) => onUpdateField('correo', e.target.value)}
              placeholder="correo@ejemplo.com"
            />
            <FieldError message={errors.correo} iconSize={12} />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-3 border-t border-edge pt-4">
        <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          Formación Previa y Procedencia
        </legend>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <Label htmlFor="adm-origen" required className="mb-1">
              Procedencia del título
            </Label>
            <Select
              id="adm-origen"
              value={form.origenTitulo}
              onChange={(e) => onUpdateField('origenTitulo', e.target.value)}
            >
              {ORIGENES_TITULO.map((origen) => (
                <option key={origen} value={origen}>
                  {origen === 'UNEFA'
                    ? 'Egresado UNEFA'
                    : origen === 'Extranjero'
                      ? 'Universidad Extranjera'
                      : 'Universidad Nacional'}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="adm-titulo" required className="mb-1">
              Título de pregrado
            </Label>
            <Input
              id="adm-titulo"
              value={form.tituloPregrado}
              error={Boolean(errors.tituloPregrado)}
              onChange={(e) => onUpdateField('tituloPregrado', e.target.value)}
              placeholder="Ej. Abogado / Ingeniero"
            />
            <FieldError message={errors.tituloPregrado} iconSize={12} />
          </div>

          <div>
            <Label htmlFor="adm-universidad" required className="mb-1">
              Universidad de origen
            </Label>
            <Input
              id="adm-universidad"
              value={form.universidadOrigen}
              error={Boolean(errors.universidadOrigen)}
              onChange={(e) =>
                onUpdateField('universidadOrigen', e.target.value)
              }
              placeholder="Ej. ULA / UNEFA"
            />
            <FieldError message={errors.universidadOrigen} iconSize={12} />
          </div>
        </div>

        {form.origenTitulo === 'Extranjero' && (
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={form.esExtranjeroResidente}
              onChange={(e) =>
                onUpdateField('esExtranjeroResidente', e.target.checked)
              }
              className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
            />
            <span>
              Aspirante extranjero residente (requiere documento de estadía
              legal o convenio)
            </span>
          </label>
        )}
      </fieldset>
    </>
  )
}
