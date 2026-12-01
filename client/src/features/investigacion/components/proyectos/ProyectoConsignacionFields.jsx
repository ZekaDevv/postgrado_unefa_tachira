import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'

export function ProyectoConsignacionFields({
  form,
  reglas,
  errors,
  onFieldChange,
  onAddInforme,
  onRemoveInforme,
}) {
  const [periodoInf, setPeriodoInf] = useState('2026-2')
  const [fechaInf, setFechaInf] = useState(() =>
    new Date().toISOString().slice(0, 10),
  )
  const [obsInf, setObsInf] = useState('')

  const handleAgregarInforme = () => {
    if (!periodoInf.trim() || !obsInf.trim()) return
    onAddInforme({
      id: `INF-${Date.now()}`,
      periodo: periodoInf.trim(),
      fecha: fechaInf || new Date().toISOString().slice(0, 10),
      observaciones: obsInf.trim(),
      avalTutor: true,
    })
    setObsInf('')
  }

  return (
    <div className="space-y-4 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/35 p-4">
      <div>
        <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          Consignación, Prerrequisitos e Informes Semestrales
        </h3>
        <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
          Límites reglamentarios ({reglas.nivel}): máx.{' '}
          {reglas.maxPaginasProyecto} páginas · {reglas.ejemplaresProyecto}{' '}
          ejemplares anillados.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface p-3 text-xs">
          <input
            type="checkbox"
            checked={Boolean(form.prerrequisitosVerificados)}
            onChange={(e) =>
              onFieldChange('prerrequisitosVerificados', e.target.checked)
            }
            className="mt-0.5 h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
          />
          <span className="text-ink">
            Prerrequisitos académicos e idioma instrumental verificados
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface p-3 text-xs">
          <input
            type="checkbox"
            checked={Boolean(form.autorizacionEscritaTutor)}
            onChange={(e) =>
              onFieldChange('autorizacionEscritaTutor', e.target.checked)
            }
            className="mt-0.5 h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
          />
          <span className="text-ink">
            Autorización escrita del tutor para consignar proyecto
          </span>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="proy-paginas">
            Extensión del proyecto (máx. {reglas.maxPaginasProyecto} págs.)
          </Label>
          <Input
            id="proy-paginas"
            type="number"
            min={0}
            max={reglas.maxPaginasProyecto}
            value={form.paginas}
            error={Boolean(errors.paginas)}
            onChange={(e) => onFieldChange('paginas', e.target.value)}
            placeholder={`Ej. ${reglas.maxPaginasProyecto - 4}`}
            className="mt-1 tabular-nums"
          />
          <FieldError message={errors.paginas} />
        </div>

        <div>
          <Label htmlFor="proy-ejemplares">
            Ejemplares anillados consignados (req. {reglas.ejemplaresProyecto})
          </Label>
          <Input
            id="proy-ejemplares"
            type="number"
            min={0}
            max={12}
            value={form.ejemplaresConsignados}
            onChange={(e) =>
              onFieldChange('ejemplaresConsignados', e.target.value)
            }
            className="mt-1 tabular-nums"
          />
        </div>
      </div>

      <div className="space-y-2 border-t border-edge pt-3">
        <p className="text-xs font-medium text-ink">
          Informes Semestrales de Avance ({form.informesSemestrales.length})
        </p>

        {form.informesSemestrales.length > 0 && (
          <ul className="space-y-1.5">
            {form.informesSemestrales.map((inf) => (
              <li
                key={inf.id}
                className="flex items-start justify-between gap-2 rounded-[var(--radius-md)] border border-edge bg-surface px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {inf.periodo} ({inf.fecha})
                  </span>
                  <p className="text-ink-secondary">{inf.observaciones}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveInforme(inf.id)}
                  aria-label={`Eliminar informe ${inf.periodo}`}
                  className="shrink-0 rounded-[var(--radius-xs)] p-1 text-ink-muted hover:bg-surface-subtle hover:text-danger"
                >
                  <Trash2 size={14} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
          <div className="sm:col-span-3">
            <Input
              aria-label="Período del informe semestral"
              value={periodoInf}
              onChange={(e) => setPeriodoInf(e.target.value)}
              placeholder="2026-2"
              className="h-9 text-xs"
            />
          </div>
          <div className="sm:col-span-3">
            <Input
              aria-label="Fecha del informe semestral"
              type="date"
              value={fechaInf}
              onChange={(e) => setFechaInf(e.target.value)}
              className="h-9 text-xs tabular-nums"
            />
          </div>
          <div className="sm:col-span-4">
            <Input
              aria-label="Resumen del avance semestral"
              value={obsInf}
              onChange={(e) => setObsInf(e.target.value)}
              placeholder="Avance avalado por tutor..."
              className="h-9 text-xs"
            />
          </div>
          <div className="sm:col-span-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleAgregarInforme}
              className="h-9 w-full"
            >
              <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Anexar</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
