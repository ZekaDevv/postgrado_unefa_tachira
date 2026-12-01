import { useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import {
  LINEAS_INVESTIGACION_POR_PROGRAMA,
  NOMBRES_PROGRAMAS_INVESTIGACION,
  PROGRAMAS_INVESTIGACION,
} from '../../constants/investigacionConstants'
import {
  buildInitialTemaBancoForm,
  validateTemaBancoForm,
} from '../../utils/investigacionFormHelpers'

export function SugerirTemaBancoForm({ onAddTema, onCancel }) {
  const [form, setForm] = useState(() => buildInitialTemaBancoForm())
  const [errors, setErrors] = useState({})

  const lineas = LINEAS_INVESTIGACION_POR_PROGRAMA[form.programa] ?? []

  const handleProgramaChange = (nextProg) => {
    const nextLineas = LINEAS_INVESTIGACION_POR_PROGRAMA[nextProg] ?? []
    setForm((prev) => ({
      ...prev,
      programa: nextProg,
      lineaInvestigacion: nextLineas[0] ?? '',
      comiteProponente: `Comité Académico de ${nextProg}`,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateTemaBancoForm(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onAddTema(form)
    setForm(buildInitialTemaBancoForm())
    setErrors({})
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/40 p-4"
    >
      <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
        Registrar Tema Propuesto por Comité Académico
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="tema-prog" required>
            Programa
          </Label>
          <Select
            id="tema-prog"
            value={form.programa}
            onChange={(e) => handleProgramaChange(e.target.value)}
            className="mt-1"
          >
            {NOMBRES_PROGRAMAS_INVESTIGACION.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="tema-linea" required>
            Línea de Investigación
          </Label>
          <Select
            id="tema-linea"
            value={form.lineaInvestigacion}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                lineaInvestigacion: e.target.value,
              }))
            }
            className="mt-1"
          >
            {lineas.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="tema-titulo" required>
          Título del Tema Sugerido
        </Label>
        <Input
          id="tema-titulo"
          value={form.titulo}
          error={Boolean(errors.titulo)}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, titulo: e.target.value }))
            setErrors((prev) => ({ ...prev, titulo: undefined }))
          }}
          placeholder="Propuesta temática pertinente a la línea..."
          className="mt-1"
        />
        <FieldError message={errors.titulo} />
      </div>

      <div>
        <Label htmlFor="tema-desc">Descripción / Alcance</Label>
        <Textarea
          id="tema-desc"
          rows={2}
          value={form.descripcion}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, descripcion: e.target.value }))
          }
          className="mt-1"
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" variant="primary" size="sm">
          Guardar en Banco
        </Button>
      </div>
    </form>
  )
}

export function LineasOficialesGrid() {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {PROGRAMAS_INVESTIGACION.map((prog) => (
        <section
          key={prog.id}
          className="rounded-[var(--radius-lg)] border border-edge bg-surface p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-accent">
              {prog.id}
            </span>
            <span className="text-xs text-ink-muted tabular-nums">
              Máx. {prog.reglas.maxPaginasProyecto} págs ·{' '}
              {prog.reglas.ejemplaresProyecto} anillados
            </span>
          </div>
          <h3 className="mt-1 text-sm font-semibold text-ink">{prog.nombre}</h3>
          <p className="mt-0.5 text-xs text-ink-muted">
            {prog.reglas.tipoProducto}
          </p>
          <ul className="mt-2.5 space-y-1 border-t border-edge pt-2.5 text-xs text-ink-secondary">
            {prog.lineasInvestigacion.map((linea) => (
              <li key={linea} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{linea}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
