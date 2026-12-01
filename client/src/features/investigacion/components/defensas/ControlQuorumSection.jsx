import { useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import { getNombreCompleto } from '../../../../utils/personFormatters'

export function ControlQuorumSection({
  principalesActivos,
  suplentesDisponibles,
  onSustituir,
  onSuspender,
}) {
  const [principalId, setPrincipalId] = useState('')
  const [suplenteId, setSuplenteId] = useState('')
  const [motivoSustitucion, setMotivoSustitucion] = useState('')
  const [motivoSuspension, setMotivoSuspension] = useState('')
  const [mostrarSuspension, setMostrarSuspension] = useState(false)

  const handleSustituir = () => {
    if (!principalId || !suplenteId) return
    onSustituir({
      principalId,
      suplenteId,
      motivo:
        motivoSustitucion.trim() ||
        'Sustitución por inasistencia justificada en control de quórum',
    })
    setPrincipalId('')
    setSuplenteId('')
    setMotivoSustitucion('')
  }

  return (
    <section className="space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5">
      <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
        Control de Quórum del Jurado
      </h3>

      {suplentesDisponibles.length > 0 ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-4">
            <Label htmlFor="quorum-principal">Principal ausente</Label>
            <Select
              id="quorum-principal"
              value={principalId}
              onChange={(e) => setPrincipalId(e.target.value)}
              className="mt-1"
            >
              <option value="">Seleccionar principal...</option>
              {principalesActivos.map((m) => (
                <option key={m.personalId} value={m.personalId}>
                  {getNombreCompleto(m)} ({m.rolJurado})
                </option>
              ))}
            </Select>
          </div>

          <div className="sm:col-span-4">
            <Label htmlFor="quorum-suplente">Suplente que asume</Label>
            <Select
              id="quorum-suplente"
              value={suplenteId}
              onChange={(e) => setSuplenteId(e.target.value)}
              className="mt-1"
            >
              <option value="">Seleccionar suplente...</option>
              {suplentesDisponibles.map((m) => (
                <option key={m.personalId} value={m.personalId}>
                  {getNombreCompleto(m)}
                </option>
              ))}
            </Select>
          </div>

          <div className="sm:col-span-4">
            <Button
              type="button"
              variant="secondary"
              size="md"
              disabled={!principalId || !suplenteId}
              onClick={handleSustituir}
              className="w-full"
            >
              Sustituir por Suplente
            </Button>
          </div>

          <div className="sm:col-span-12">
            <Input
              aria-label="Motivo de sustitución de jurado"
              value={motivoSustitucion}
              onChange={(e) => setMotivoSustitucion(e.target.value)}
              placeholder="Motivo de sustitución (opcional)..."
            />
          </div>
        </div>
      ) : (
        <p className="text-xs text-ink-muted">
          No quedan suplentes disponibles para sustitución adicional.
        </p>
      )}

      <div className="border-t border-edge pt-2.5">
        {!mostrarSuspension ? (
          <button
            type="button"
            onClick={() => setMostrarSuspension(true)}
            className="text-xs font-medium text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
          >
            Suspender acto y reprogramar automáticamente para la semana siguiente
          </button>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="quorum-suspension">
              Motivo de suspensión (reprogramación automática a la semana siguiente)
            </Label>
            <Textarea
              id="quorum-suspension"
              rows={2}
              value={motivoSuspension}
              onChange={(e) => setMotivoSuspension(e.target.value)}
              placeholder="Ej. Falta de quórum por inasistencia justificada..."
            />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setMostrarSuspension(false)}
              >
                Cancelar
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => onSuspender(motivoSuspension.trim())}
              >
                Confirmar Suspensión (+7 días)
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
