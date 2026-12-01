import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import { ESTADOS_SECCION } from '../../constants/programacionConstants'

export function SeccionDatosFields({
  form,
  errors,
  cohortesPeriodo,
  selectedCohorte,
  onUpdateField,
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
        Datos Curriculares y Cohorte
      </legend>

      <div>
        <Label htmlFor="sec-cohorte" required className="mb-1">
          Cohorte del período
        </Label>
        <Select
          id="sec-cohorte"
          value={form.cohorteId}
          error={Boolean(errors.cohorteId)}
          onChange={(e) => onUpdateField('cohorteId', e.target.value)}
        >
          <option value="">Selecciona una cohorte...</option>
          {cohortesPeriodo.map((coh) => (
            <option key={coh.id} value={coh.id}>
              {coh.programaId} — {coh.programaNombre} · Cohorte{' '}
              {coh.codigoCohorte} (Término {coh.termino})
            </option>
          ))}
        </Select>
        <FieldError message={errors.cohorteId} iconSize={12} />
        {selectedCohorte && (
          <p className="mt-1 text-xs text-ink-muted tabular-nums">
            Programa:{' '}
            <strong className="text-ink">{selectedCohorte.programaNombre}</strong>{' '}
            · Término {selectedCohorte.termino}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="sm:col-span-3">
          <Label htmlFor="sec-codigo" required className="mb-1">
            Código UC
          </Label>
          <Input
            id="sec-codigo"
            value={form.codigoAsignatura}
            error={Boolean(errors.codigoAsignatura)}
            onChange={(e) =>
              onUpdateField('codigoAsignatura', e.target.value.toUpperCase())
            }
            placeholder="Ej. DIE-101"
            className="font-mono uppercase tabular-nums"
          />
          <FieldError message={errors.codigoAsignatura} iconSize={12} />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="sec-numero" required className="mb-1">
            Sección
          </Label>
          <Input
            id="sec-numero"
            value={form.seccion}
            error={Boolean(errors.seccion)}
            onChange={(e) => onUpdateField('seccion', e.target.value)}
            placeholder="01"
            className="font-mono tabular-nums"
          />
          <FieldError message={errors.seccion} iconSize={12} />
        </div>

        <div className="sm:col-span-7">
          <Label htmlFor="sec-nombre" required className="mb-1">
            Nombre de la unidad curricular
          </Label>
          <Input
            id="sec-nombre"
            value={form.nombreAsignatura}
            error={Boolean(errors.nombreAsignatura)}
            onChange={(e) => onUpdateField('nombreAsignatura', e.target.value)}
            placeholder="Ej. Epistemología de las Innovaciones Educativas"
          />
          <FieldError message={errors.nombreAsignatura} iconSize={12} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <Label htmlFor="sec-uc" required className="mb-1">
            Unidades de crédito (UC)
          </Label>
          <Input
            id="sec-uc"
            type="number"
            min={1}
            max={12}
            value={form.unidadesCredito}
            error={Boolean(errors.unidadesCredito)}
            onChange={(e) => onUpdateField('unidadesCredito', e.target.value)}
            className="tabular-nums"
          />
          <FieldError message={errors.unidadesCredito} iconSize={12} />
        </div>

        <div>
          <Label htmlFor="sec-cupo" required className="mb-1">
            Cupo máximo
          </Label>
          <Input
            id="sec-cupo"
            type="number"
            min={1}
            max={200}
            value={form.cupoMaximo}
            error={Boolean(errors.cupoMaximo)}
            onChange={(e) => onUpdateField('cupoMaximo', e.target.value)}
            className="tabular-nums"
          />
          <FieldError message={errors.cupoMaximo} iconSize={12} />
        </div>

        <div>
          <Label htmlFor="sec-estado" required className="mb-1">
            Estado de sección
          </Label>
          <Select
            id="sec-estado"
            value={form.estado}
            onChange={(e) => onUpdateField('estado', e.target.value)}
          >
            {ESTADOS_SECCION.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
        </div>
      </div>
    </fieldset>
  )
}
