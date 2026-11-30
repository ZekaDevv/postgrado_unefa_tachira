import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import {
  CONDICIONES_ACADEMICAS,
  ESTADOS_IDIOMA_INSTRUMENTAL,
  ETAPAS_INVESTIGACION,
  PERIODOS_ACADEMICOS,
  REGLAS_NORMATIVAS,
} from '../../constants/participantesConstants'
import { getLimitesReconocimiento } from '../../utils/trayectoriaFormHelpers'

export function TrayectoriaRendimientoFields({
  form,
  errors,
  programaCfg,
  onUpdateField,
}) {
  const { maxReconInterno, maxReconExterno } =
    getLimitesReconocimiento(programaCfg)

  return (
    <>
      <fieldset className="space-y-3">
        <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          Condición Académica y Período
        </legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <Label htmlFor="tray-condicion" required className="mb-1">
              Condición académica
            </Label>
            <Select
              id="tray-condicion"
              value={form.condicionAcademica}
              onChange={(e) =>
                onUpdateField('condicionAcademica', e.target.value)
              }
            >
              {CONDICIONES_ACADEMICAS.filter((c) => c !== 'Aspirante').map(
                (cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ),
              )}
            </Select>
          </div>

          <div>
            <Label htmlFor="tray-periodo" className="mb-1">
              Período actual
            </Label>
            <Select
              id="tray-periodo"
              value={form.periodoActual}
              onChange={(e) => onUpdateField('periodoActual', e.target.value)}
            >
              {PERIODOS_ACADEMICOS.map((per) => (
                <option key={per} value={per}>
                  {per}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="tray-termino" className="mb-1">
              Término que cursa
            </Label>
            <Input
              id="tray-termino"
              type="number"
              min={1}
              max={12}
              value={form.terminoActual}
              onChange={(e) => onUpdateField('terminoActual', e.target.value)}
              className="tabular-nums"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={form.inscritoPeriodoActual}
              onChange={(e) =>
                onUpdateField('inscritoPeriodoActual', e.target.checked)
              }
              className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
            />
            <span>Inscrito en el período actual</span>
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={Number(form.prorrogaAprobadaAnios) > 0}
              onChange={(e) =>
                onUpdateField(
                  'prorrogaAprobadaAnios',
                  e.target.checked ? 1 : 0,
                )
              }
              className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
            />
            <span>Prórroga de permanencia aprobada (+1 año)</span>
          </label>
        </div>
      </fieldset>

      <fieldset className="space-y-3 border-t border-edge pt-4">
        <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          Rendimiento y Unidades Crédito (Mín. {programaCfg.ucMinimas} UC)
        </legend>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Label htmlFor="tray-uc" required className="mb-1">
              UC Aprobadas
            </Label>
            <Input
              id="tray-uc"
              type="number"
              min={0}
              max={90}
              error={Boolean(errors.unidadesCreditoAprobadas)}
              value={form.unidadesCreditoAprobadas}
              onChange={(e) =>
                onUpdateField('unidadesCreditoAprobadas', e.target.value)
              }
              className="tabular-nums"
            />
            <FieldError
              message={errors.unidadesCreditoAprobadas}
              iconSize={12}
            />
          </div>

          <div>
            <Label htmlFor="tray-indice" required className="mb-1">
              Índice Académico
            </Label>
            <Input
              id="tray-indice"
              type="number"
              step="0.05"
              min={0}
              max={20}
              error={Boolean(errors.indiceAcademico)}
              value={form.indiceAcademico}
              onChange={(e) => onUpdateField('indiceAcademico', e.target.value)}
              className="tabular-nums"
            />
            {errors.indiceAcademico ? (
              <FieldError message={errors.indiceAcademico} iconSize={12} />
            ) : Number(form.indiceAcademico) > 0 &&
              Number(form.indiceAcademico) <
                REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA ? (
              <p className="mt-1 text-xs font-medium text-warning">
                Bajo el mínimo de permanencia (14,50).
              </p>
            ) : (
              <p className="mt-1 text-xs text-ink-muted">
                Escala 0–20 · Mín. 14,50
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="tray-rec-int" className="mb-1">
              Reconocidas (Int. / Ext.)
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                id="tray-rec-int"
                type="number"
                min={0}
                max={maxReconInterno}
                aria-label="Unidades crédito reconocidas internas"
                error={Boolean(errors.ucReconocidasInternas)}
                value={form.ucReconocidasInternas}
                onChange={(e) =>
                  onUpdateField('ucReconocidasInternas', e.target.value)
                }
                className="tabular-nums"
              />
              <Input
                id="tray-rec-ext"
                type="number"
                min={0}
                max={maxReconExterno}
                aria-label="Unidades crédito reconocidas externas"
                error={Boolean(errors.ucReconocidasExternas)}
                value={form.ucReconocidasExternas}
                onChange={(e) =>
                  onUpdateField('ucReconocidasExternas', e.target.value)
                }
                className="tabular-nums"
              />
            </div>
            {errors.ucReconocidasInternas || errors.ucReconocidasExternas ? (
              <FieldError
                message={
                  errors.ucReconocidasInternas || errors.ucReconocidasExternas
                }
                iconSize={12}
              />
            ) : (
              <p className="mt-1 text-xs text-ink-muted tabular-nums">
                Máx. {maxReconInterno} int. / {maxReconExterno} ext.
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="tray-acred" className="mb-1">
              Acreditadas (Baremo)
            </Label>
            <Input
              id="tray-acred"
              type="number"
              min={0}
              max={programaCfg.maxAcreditacionUC}
              error={Boolean(errors.unidadesCreditoAcreditadas)}
              value={form.unidadesCreditoAcreditadas}
              onChange={(e) =>
                onUpdateField('unidadesCreditoAcreditadas', e.target.value)
              }
              className="tabular-nums"
            />
            {errors.unidadesCreditoAcreditadas ? (
              <FieldError
                message={errors.unidadesCreditoAcreditadas}
                iconSize={12}
              />
            ) : (
              <p className="mt-1 text-xs text-ink-muted tabular-nums">
                Tope: {programaCfg.maxAcreditacionUC} UC
              </p>
            )}
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-3 border-t border-edge pt-4">
        <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          Idioma Instrumental, Estudios Individualizados e Investigación
        </legend>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <Label htmlFor="tray-idioma" className="mb-1">
              Idioma Instrumental
            </Label>
            <Select
              id="tray-idioma"
              value={form.idiomaEstado}
              onChange={(e) => onUpdateField('idiomaEstado', e.target.value)}
            >
              {ESTADOS_IDIOMA_INSTRUMENTAL.map((estado) => (
                <option key={estado} value={estado}>
                  {estado}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="tray-idioma-nota" className="mb-1">
              Nota Idioma (opcional)
            </Label>
            <Input
              id="tray-idioma-nota"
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

          <div>
            <Label htmlFor="tray-ei" className="mb-1">
              Est. Individualizados aprobados
            </Label>
            <Input
              id="tray-ei"
              type="number"
              min={0}
              max={6}
              value={form.estudiosIndivAprobados}
              onChange={(e) =>
                onUpdateField('estudiosIndivAprobados', e.target.value)
              }
              className="tabular-nums"
            />
            <p className="mt-1 text-xs text-ink-muted tabular-nums">
              Requeridos: {programaCfg.estudiosIndividualizadosRequeridos}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="tray-etapa" className="mb-1">
              Etapa de Trabajo de Grado / Tesis
            </Label>
            <Select
              id="tray-etapa"
              value={form.investigacionEtapa}
              onChange={(e) =>
                onUpdateField('investigacionEtapa', e.target.value)
              }
            >
              {ETAPAS_INVESTIGACION.map((etapa) => (
                <option key={etapa} value={etapa}>
                  {etapa}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="tray-tutor" className="mb-1">
              Tutor asignado
            </Label>
            <Input
              id="tray-tutor"
              value={form.tutorNombre}
              onChange={(e) => onUpdateField('tutorNombre', e.target.value)}
              placeholder="Ej. Dra. Beatriz Elena Contreras"
            />
          </div>
        </div>
      </fieldset>
    </>
  )
}
