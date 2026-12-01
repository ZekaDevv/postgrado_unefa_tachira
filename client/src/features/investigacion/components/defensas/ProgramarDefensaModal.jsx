import { useMemo, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { getApellidosYNombres } from '../../../../utils/personFormatters'
import { addDaysIso } from '../../utils/investigacionDefensaMutations'
import { getReglasNivel } from '../../utils/investigacionSelectors'
import { ControlQuorumSection } from './ControlQuorumSection'

function diffDiasContinuos(desdeIso, hastaIso) {
  if (!desdeIso || !hastaIso) return null
  const start = new Date(`${desdeIso}T00:00:00`)
  const end = new Date(`${hastaIso}T00:00:00`)
  return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
}

export function ProgramarDefensaModal({
  expediente,
  onClose,
  onProgramar,
  onSuspender,
  onSustituirJurado,
}) {
  const reglas = getReglasNivel(expediente?.nivel)
  const fechaRusticos = expediente?.proyecto?.fechaConsignacionRusticos ?? null
  const fechaMinReglamentaria = fechaRusticos
    ? addDaysIso(fechaRusticos, reglas.diasContinuosDefensaMin)
    : null
  const fechaMaxReglamentaria = fechaRusticos
    ? addDaysIso(fechaRusticos, reglas.diasContinuosDefensaMax)
    : null

  const [fecha, setFecha] = useState(
    () =>
      expediente?.defensa?.fecha ||
      fechaMinReglamentaria ||
      new Date().toISOString().slice(0, 10),
  )
  const [hora, setHora] = useState(() => expediente?.defensa?.hora || '09:00')
  const [lugar, setLugar] = useState(
    () =>
      expediente?.defensa?.lugar ||
      'Salón de Usos Múltiples — Postgrado UNEFA Núcleo Táchira',
  )
  const [duracion, setDuracion] = useState(
    () =>
      expediente?.defensa?.duracionEstimadaMin || reglas.exposicionMinutos.min,
  )
  const [fueraDeCampus, setFueraDeCampus] = useState(
    () => Boolean(expediente?.defensa?.fueraDeCampus),
  )
  const [autorizacionConsejo, setAutorizacionConsejo] = useState(
    () => expediente?.defensa?.autorizacionConsejoNucleo ?? '',
  )
  const [errors, setErrors] = useState({})

  const principalesActivos = useMemo(
    () => (expediente?.jurado?.principales ?? []).filter((m) => !m.inhibido),
    [expediente],
  )
  const suplentesDisponibles = useMemo(
    () => (expediente?.jurado?.suplentes ?? []).filter((m) => !m.inhibido),
    [expediente],
  )

  const diasDesdeRusticos = diffDiasContinuos(fechaRusticos, fecha)
  const fueraDeRango =
    diasDesdeRusticos !== null &&
    (diasDesdeRusticos < reglas.diasContinuosDefensaMin ||
      diasDesdeRusticos > reglas.diasContinuosDefensaMax)

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!fecha) nextErrors.fecha = 'Selecciona la fecha del acto de defensa.'
    if (!hora.trim()) nextErrors.hora = 'Indica la hora.'
    if (!lugar.trim()) nextErrors.lugar = 'Indica el lugar o sede.'
    if (fueraDeRango) {
      nextErrors.fecha = `La fecha debe ubicarse entre ${reglas.diasContinuosDefensaMin} y ${reglas.diasContinuosDefensaMax} días continuos desde la consignación de rústicos (${fechaMinReglamentaria} al ${fechaMaxReglamentaria}).`
    }
    if (fueraDeCampus && !autorizacionConsejo.trim()) {
      nextErrors.autorizacionConsejo =
        'Requerida autorización del Consejo de Núcleo para defensa fuera del campus.'
    }
    const durNum = Number(duracion)
    if (
      Number.isNaN(durNum) ||
      durNum < reglas.exposicionMinutos.min ||
      durNum > reglas.exposicionMinutos.max
    ) {
      nextErrors.duracion = `Exposición oral reglamentaria: ${reglas.exposicionMinutos.min} a ${reglas.exposicionMinutos.max} minutos.`
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onProgramar(expediente.id, {
      fecha,
      hora: hora.trim(),
      lugar: lugar.trim(),
      modalidad: 'Presencial',
      duracionEstimadaMin: durNum,
      fueraDeCampus,
      autorizacionConsejoNucleo: autorizacionConsejo.trim(),
    })
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="2xl"
      ariaLabelledBy="programar-defensa-title"
    >
      <Modal.Header>
        <div className="min-w-0">
          <h2
            id="programar-defensa-title"
            className="font-serif text-xl font-semibold text-ink"
          >
            Programación de Defensa y Control de Quórum
          </h2>
          <p className="mt-0.5 truncate text-xs text-ink-secondary">
            {expediente.codigo} · {getApellidosYNombres(expediente.participante)}{' '}
            · {expediente.programa}
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <Modal.Body className="space-y-4">
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 px-3.5 py-2.5 text-xs text-ink-secondary tabular-nums">
            Exposición oral reglamentaria en {expediente.nivel}:{' '}
            <strong className="text-ink">
              {reglas.exposicionMinutos.min} a {reglas.exposicionMinutos.max}{' '}
              minutos
            </strong>
            {fechaRusticos && (
              <>
                {' · '}Ventana de defensa ({reglas.diasContinuosDefensaMin} a{' '}
                {reglas.diasContinuosDefensaMax} días continuos):{' '}
                <strong className="text-ink">
                  {fechaMinReglamentaria} al {fechaMaxReglamentaria}
                </strong>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <Label htmlFor="def-fecha" required>
                Fecha del Acto
              </Label>
              <Input
                id="def-fecha"
                type="date"
                value={fecha}
                error={Boolean(errors.fecha)}
                onChange={(e) => {
                  setFecha(e.target.value)
                  setErrors((prev) => ({ ...prev, fecha: undefined }))
                }}
                className="mt-1 tabular-nums"
              />
              <FieldError message={errors.fecha} />
            </div>

            <div>
              <Label htmlFor="def-hora" required>
                Hora
              </Label>
              <Input
                id="def-hora"
                type="time"
                value={hora}
                error={Boolean(errors.hora)}
                onChange={(e) => {
                  setHora(e.target.value)
                  setErrors((prev) => ({ ...prev, hora: undefined }))
                }}
                className="mt-1 tabular-nums"
              />
              <FieldError message={errors.hora} />
            </div>

            <div>
              <Label htmlFor="def-duracion" required>
                Duración de exposición (minutos)
              </Label>
              <Input
                id="def-duracion"
                type="number"
                min={reglas.exposicionMinutos.min}
                max={reglas.exposicionMinutos.max}
                value={duracion}
                error={Boolean(errors.duracion)}
                onChange={(e) => {
                  setDuracion(e.target.value)
                  setErrors((prev) => ({ ...prev, duracion: undefined }))
                }}
                className="mt-1 tabular-nums"
              />
              <FieldError message={errors.duracion} />
            </div>
          </div>

          <div>
            <Label htmlFor="def-lugar" required>
              Lugar / Aula / Sede
            </Label>
            <Input
              id="def-lugar"
              value={lugar}
              error={Boolean(errors.lugar)}
              onChange={(e) => {
                setLugar(e.target.value)
                setErrors((prev) => ({ ...prev, lugar: undefined }))
              }}
              className="mt-1"
            />
            <FieldError message={errors.lugar} />
          </div>

          <div className="space-y-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/35 p-3">
            <label className="flex cursor-pointer items-center gap-2 text-xs text-ink">
              <input
                type="checkbox"
                checked={fueraDeCampus}
                onChange={(e) => setFueraDeCampus(e.target.checked)}
                className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
              />
              <span>
                Acto programado fuera del campus universitario (requiere
                autorización del Consejo de Núcleo)
              </span>
            </label>

            {fueraDeCampus && (
              <div>
                <Label htmlFor="def-autorizacion" required>
                  Número de Autorización del Consejo de Núcleo
                </Label>
                <Input
                  id="def-autorizacion"
                  value={autorizacionConsejo}
                  error={Boolean(errors.autorizacionConsejo)}
                  onChange={(e) => {
                    setAutorizacionConsejo(e.target.value)
                    setErrors((prev) => ({
                      ...prev,
                      autorizacionConsejo: undefined,
                    }))
                  }}
                  placeholder="Resolución Consejo de Núcleo 2026-140"
                  className="mt-1 font-mono"
                />
                <FieldError message={errors.autorizacionConsejo} />
              </div>
            )}
          </div>

          <ControlQuorumSection
            principalesActivos={principalesActivos}
            suplentesDisponibles={suplentesDisponibles}
            onSustituir={(payload) =>
              onSustituirJurado(expediente.id, payload)
            }
            onSuspender={(motivo) => {
              const fechaBase = expediente?.defensa?.fecha || fecha
              onSuspender(expediente.id, {
                motivo:
                  motivo ||
                  'Suspensión por falta de quórum reglamentario; reprogramada para la semana siguiente.',
                nuevaFechaTentativa: addDaysIso(fechaBase, 7),
              })
            }}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cerrar
          </Button>
          <Button type="submit" variant="primary">
            Guardar Programación de Defensa
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
