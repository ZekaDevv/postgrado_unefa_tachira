import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import {
  COHORTES_DISPONIBLES,
  ESTADOS_ADMISION,
  ESTADOS_IDIOMA_INSTRUMENTAL,
  NOMBRES_PROGRAMAS,
  PERIODOS_ACADEMICOS,
} from '../../constants/participantesConstants'

export function AdmisionPostulacionFields({
  form,
  errors,
  programaCfg,
  onUpdateField,
}) {
  return (
    <fieldset className="space-y-3 border-t border-edge pt-4">
      <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
        Postulación y Evaluación
      </legend>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="sm:col-span-6">
          <Label htmlFor="adm-programa" required className="mb-1">
            Programa de Postgrado
          </Label>
          <Select
            id="adm-programa"
            value={form.programa}
            onChange={(e) => onUpdateField('programa', e.target.value)}
          >
            {NOMBRES_PROGRAMAS.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </Select>
        </div>

        <div className="sm:col-span-3">
          <Label htmlFor="adm-cohorte" className="mb-1">
            Cohorte
          </Label>
          <Select
            id="adm-cohorte"
            value={form.cohorte}
            onChange={(e) => onUpdateField('cohorte', e.target.value)}
          >
            {COHORTES_DISPONIBLES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>

        <div className="sm:col-span-3">
          <Label htmlFor="adm-periodo" className="mb-1">
            Período ingreso
          </Label>
          <Select
            id="adm-periodo"
            value={form.periodoIngreso}
            onChange={(e) => onUpdateField('periodoIngreso', e.target.value)}
          >
            {PERIODOS_ACADEMICOS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        <div>
          <Label htmlFor="adm-estado" className="mb-1">
            Estado de admisión
          </Label>
          <Select
            id="adm-estado"
            value={form.estadoAdmision}
            onChange={(e) => onUpdateField('estadoAdmision', e.target.value)}
          >
            {ESTADOS_ADMISION.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="adm-entrevista" className="mb-1">
            Fecha entrevista
          </Label>
          <Input
            id="adm-entrevista"
            type="date"
            value={form.fechaEntrevista}
            onChange={(e) => onUpdateField('fechaEntrevista', e.target.value)}
            className="tabular-nums"
          />
        </div>

        <div>
          <Label htmlFor="adm-baremo" className="mb-1">
            Puntaje baremo (0–100)
          </Label>
          <Input
            id="adm-baremo"
            type="number"
            min={0}
            max={100}
            placeholder="—"
            error={Boolean(errors.puntajeBaremo)}
            value={form.puntajeBaremo}
            onChange={(e) => onUpdateField('puntajeBaremo', e.target.value)}
            className="tabular-nums"
          />
          <FieldError message={errors.puntajeBaremo} iconSize={12} />
        </div>

        <div>
          <Label htmlFor="adm-idioma" className="mb-1">
            Idioma Instrumental
          </Label>
          <Select
            id="adm-idioma"
            value={form.idiomaEstado}
            onChange={(e) => onUpdateField('idiomaEstado', e.target.value)}
          >
            {ESTADOS_IDIOMA_INSTRUMENTAL.map((st) => (
              <option key={st} value={st}>
                {st === 'Aprobado (Certificado 80h)'
                  ? 'Certificado (≥ 80 h)'
                  : st}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {form.idiomaEstado === 'Aprobado (Suficiencia)' && (
        <div className="max-w-[200px]">
          <Label htmlFor="adm-idioma-nota" className="mb-1">
            Nota prueba suficiencia
          </Label>
          <Input
            id="adm-idioma-nota"
            type="number"
            min={0}
            max={20}
            placeholder="Mín. 14"
            error={Boolean(errors.idiomaNota)}
            value={form.idiomaNota}
            onChange={(e) => onUpdateField('idiomaNota', e.target.value)}
            className="tabular-nums"
          />
          <FieldError message={errors.idiomaNota} iconSize={12} />
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="adm-linea" className="mb-1">
            Línea de investigación
          </Label>
          <Select
            id="adm-linea"
            value={form.lineaInvestigacion}
            onChange={(e) =>
              onUpdateField('lineaInvestigacion', e.target.value)
            }
          >
            {programaCfg.lineasInvestigacion.map((linea) => (
              <option key={linea} value={linea}>
                {linea}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="adm-propuesta" className="mb-1">
            Título tentativo de propuesta
          </Label>
          <Input
            id="adm-propuesta"
            value={form.tituloTentativo}
            onChange={(e) => onUpdateField('tituloTentativo', e.target.value)}
            placeholder="Tema a discutir en entrevista con el Comité"
          />
        </div>
      </div>
    </fieldset>
  )
}
