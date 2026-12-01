import { AlertTriangle, Plus, Trash2 } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import { AULAS_PRESET_NUMEROS } from '../../constants/programacionConstants'

export function SeccionDocenteHorarioFields({
  form,
  errors,
  docentes,
  docenteSeleccionado,
  gradoInferior,
  choquesEnVivo,
  onUpdateField,
  onAddHorario,
  onUpdateHorario,
  onRemoveHorario,
}) {
  const tieneChoques =
    choquesEnVivo.choquesDocente.length > 0 ||
    choquesEnVivo.choquesAula.length > 0

  return (
    <>
      <fieldset className="space-y-3 border-t border-edge pt-4">
        <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          Docente Asignado y Comité Académico
        </legend>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-start">
          <div>
            <Label htmlFor="sec-docente" required className="mb-1">
              Docente asignado
            </Label>
            <Select
              id="sec-docente"
              value={form.docenteId}
              error={Boolean(errors.docenteId)}
              onChange={(e) => onUpdateField('docenteId', e.target.value)}
            >
              <option value="">Selecciona un docente...</option>
              {docentes.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.apellidosYNombres} — {doc.gradoAcademico}
                  {!doc.disponible ? ' [No disponible]' : ''}
                </option>
              ))}
            </Select>
            <FieldError message={errors.docenteId} iconSize={12} />
          </div>

          <div className="sm:pt-6">
            <label className="flex h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3 text-sm text-ink">
              <input
                type="checkbox"
                checked={form.propuestoPorComite}
                onChange={(e) =>
                  onUpdateField('propuestoPorComite', e.target.checked)
                }
                className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
              />
              <span>Propuesto por Comité Académico</span>
            </label>
          </div>
        </div>

        {docenteSeleccionado && !docenteSeleccionado.disponible && (
          <div className="flex items-start gap-2 rounded-[var(--radius-md)] border border-warning-border bg-warning-bg px-3 py-2 text-xs text-warning">
            <AlertTriangle
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <span>
              <strong>{docenteSeleccionado.nombreCompleto}</strong> figura
              actualmente como <strong>No disponible</strong>.
            </span>
          </div>
        )}

        {gradoInferior && (
          <div className="flex items-start gap-2 rounded-[var(--radius-md)] border border-warning-border bg-warning-bg px-3 py-2 text-xs text-warning">
            <AlertTriangle
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <span>
              <strong>Advertencia académica:</strong> El grado del docente (
              {docenteSeleccionado.gradoAcademico}) es inferior al nivel del
              programa seleccionado.
            </span>
          </div>
        )}
      </fieldset>

      <fieldset className="space-y-3 border-t border-edge pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Horario de Sábados y Aulas ({form.horarios.length})
          </legend>
          <Button variant="secondary" size="sm" onClick={onAddHorario}>
            <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Agregar bloque</span>
          </Button>
        </div>

        <FieldError message={errors.horarios} iconSize={12} />

        {tieneChoques && (
          <div className="space-y-1 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg px-3 py-2 text-xs text-danger">
            {choquesEnVivo.choquesDocente.map((ch, idx) => (
              <p key={`ch-doc-${idx}`}>
                <strong>Choque de docente:</strong> coincide el sábado (
                {ch.rango}) con{' '}
                <span className="font-mono">
                  {ch.codigoAsignatura} Sec. {ch.seccion}
                </span>
                .
              </p>
            ))}
            {choquesEnVivo.choquesAula.map((ch, idx) => (
              <p key={`ch-aula-${idx}`}>
                <strong>Choque de aula:</strong> Aula {ch.aulaNumero} ocupada el
                sábado ({ch.rango}) por{' '}
                <span className="font-mono">
                  {ch.codigoAsignatura} Sec. {ch.seccion}
                </span>
                .
              </p>
            ))}
          </div>
        )}

        {form.horarios.length === 0 ? (
          <p className="rounded-[var(--radius-md)] border border-dashed border-edge-strong px-3 py-3 text-xs text-ink-muted">
            Sin bloques horarios definidos (generará alerta de programación si
            la sección está activa).
          </p>
        ) : (
          <div className="space-y-2.5">
            {form.horarios.map((bloque, idx) => {
              const parsedNum = Number.parseInt(bloque.aulaNumero, 10)
              const isPreset =
                Number.isInteger(parsedNum) &&
                AULAS_PRESET_NUMEROS.includes(parsedNum)
              const isCustomMode =
                bloque.aulaNumero === '__custom__' ||
                (bloque.aulaNumero !== '' && !isPreset)
              const selectValue = isCustomMode
                ? '__custom__'
                : String(bloque.aulaNumero ?? '')

              return (
                <div
                  key={`bloque-${idx}`}
                  className="grid grid-cols-1 gap-2 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-2.5 sm:grid-cols-12 sm:items-end"
                >
                  <div className="sm:col-span-2">
                    <span className="mb-1 block text-xs font-medium text-ink-secondary">
                      Día
                    </span>
                    <div className="flex h-10 items-center rounded-[var(--radius-md)] border border-edge bg-surface-subtle px-3 text-sm font-medium text-ink">
                      Sábado
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor={`hor-ini-${idx}`} className="mb-1 text-xs">
                      Inicio
                    </Label>
                    <Input
                      id={`hor-ini-${idx}`}
                      type="time"
                      value={bloque.horaInicio}
                      onChange={(e) =>
                        onUpdateHorario(idx, 'horaInicio', e.target.value)
                      }
                      className="tabular-nums"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor={`hor-fin-${idx}`} className="mb-1 text-xs">
                      Fin
                    </Label>
                    <Input
                      id={`hor-fin-${idx}`}
                      type="time"
                      value={bloque.horaFin}
                      onChange={(e) =>
                        onUpdateHorario(idx, 'horaFin', e.target.value)
                      }
                      className="tabular-nums"
                    />
                  </div>

                  <div className="sm:col-span-5">
                    <Label htmlFor={`hor-aula-${idx}`} className="mb-1 text-xs">
                      Aula (solo número)
                    </Label>
                    <div className="flex items-center gap-2">
                      <Select
                        id={`hor-aula-${idx}`}
                        value={selectValue}
                        onChange={(e) => {
                          const val = e.target.value
                          onUpdateHorario(
                            idx,
                            'aulaNumero',
                            val === '__custom__' ? '13' : val,
                          )
                        }}
                        className={isCustomMode ? 'w-3/5' : 'w-full'}
                      >
                        <option value="">Selecciona aula...</option>
                        {AULAS_PRESET_NUMEROS.map((num) => (
                          <option key={num} value={String(num)}>
                            Aula {num}
                          </option>
                        ))}
                        <option value="__custom__">Otro número...</option>
                      </Select>

                      {isCustomMode && (
                        <Input
                          type="number"
                          min={1}
                          max={99}
                          aria-label={`Número de aula personalizado bloque ${idx + 1}`}
                          value={
                            bloque.aulaNumero === '__custom__'
                              ? ''
                              : bloque.aulaNumero
                          }
                          onChange={(e) =>
                            onUpdateHorario(idx, 'aulaNumero', e.target.value)
                          }
                          placeholder="N.º"
                          className="w-2/5 font-mono tabular-nums"
                        />
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end sm:col-span-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onRemoveHorario(idx)}
                      aria-label={`Eliminar bloque horario ${idx + 1}`}
                      title="Eliminar bloque"
                    >
                      <Trash2
                        size={15}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="text-danger"
                      />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </fieldset>
    </>
  )
}
