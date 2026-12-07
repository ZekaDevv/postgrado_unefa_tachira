import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { PhotoUploadField } from '../../../../components/ui/PhotoUploadField'
import { Select } from '../../../../components/ui/Select'
import { ORIGENES_TITULO } from '../../constants/participantesConstants'

export function AdmisionIdentificacionFields({ form, errors, onUpdateField }) {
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
            <Label htmlFor="adm-cedula" required className="mb-1">
              Cédula de identidad
            </Label>
            <Input
              id="adm-cedula"
              value={form.cedula}
              error={Boolean(errors.cedula)}
              onChange={(e) => onUpdateField('cedula', e.target.value)}
              placeholder="Ej. V-21.482.910"
              className="font-mono tabular-nums"
            />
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
            <Label htmlFor="adm-telefono" className="mb-1">
              Teléfono
            </Label>
            <Input
              id="adm-telefono"
              value={form.telefono}
              onChange={(e) => onUpdateField('telefono', e.target.value)}
              placeholder="Ej. 0414-7321840"
              className="font-mono tabular-nums"
            />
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
                      : 'Otra Universidad Nacional'}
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
