import { useId, useMemo, useRef, useState } from 'react'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import {
  CAUSALES_RETIRO,
  NOMBRES_PROGRAMAS,
  PERIODOS_ACADEMICOS,
  TIPOS_MOVIMIENTO,
} from '../../constants/participantesConstants'
import {
  getApellidosYNombres,
  puedeCambiarPrograma,
  puedeReingresar,
} from '../../utils/participantesSelectors'

export function MovimientoFormModal({ participantes = [], onClose, onSave }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  const elegibles = useMemo(
    () =>
      participantes.filter(
        (item) =>
          item.condicionAcademica !== 'Aspirante' &&
          item.condicionAcademica !== 'Egresado',
      ),
    [participantes],
  )

  const [participanteId, setParticipanteId] = useState(
    () => elegibles[0]?.id ?? '',
  )
  const [tipo, setTipo] = useState(TIPOS_MOVIMIENTO[0])
  const [periodo, setPeriodo] = useState(PERIODOS_ACADEMICOS[0])
  const [causal, setCausal] = useState(CAUSALES_RETIRO[0])
  const [programaDestino, setProgramaDestino] = useState('')
  const [motivo, setMotivo] = useState('')
  const [errors, setErrors] = useState({})

  const selectedParticipante = useMemo(
    () => elegibles.find((p) => p.id === participanteId) ?? null,
    [elegibles, participanteId],
  )

  const programasDestinoDisponibles = useMemo(() => {
    if (!selectedParticipante) return NOMBRES_PROGRAMAS
    return NOMBRES_PROGRAMAS.filter((p) => p !== selectedParticipante.programa)
  }, [selectedParticipante])

  const avisoRegla = useMemo(() => {
    if (!selectedParticipante) return null
    if (tipo === 'Cambio de Programa') {
      return puedeCambiarPrograma(selectedParticipante)
    }
    if (tipo === 'Reingreso') {
      return puedeReingresar(selectedParticipante)
    }
    return null
  }, [tipo, selectedParticipante])

  const clearError = (key) => {
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!participanteId) {
      nextErrors.participanteId = 'Selecciona un participante.'
    }
    if (tipo === 'Cambio de Programa' && !programaDestino) {
      nextErrors.programaDestino = 'Selecciona el programa de destino.'
    }
    if (!motivo.trim()) {
      nextErrors.motivo = 'Describe el motivo o justificación de la solicitud.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSave(participanteId, {
      tipo,
      periodo,
      causal: tipo === 'Retiro' ? causal : null,
      programaDestino: tipo === 'Cambio de Programa' ? programaDestino : null,
      motivo: motivo.trim(),
    })
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="xl"
      className="max-h-[90dvh]"
    >
      <Modal.Header>
        <div>
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            Registrar Movimiento Académico
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Ingresa una solicitud de retiro, reingreso, cambio de programa,
            reconocimiento o acreditación.
          </p>
        </div>
        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar formulario de movimiento"
        />
      </Modal.Header>

      <form
        onSubmit={handleSubmit}
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
        noValidate
      >
        <Modal.Body className="space-y-4">
          <div>
            <Label htmlFor="mov-participante" required className="mb-1">
              Participante
            </Label>
            <Select
              id="mov-participante"
              value={participanteId}
              error={Boolean(errors.participanteId)}
              onChange={(e) => {
                setParticipanteId(e.target.value)
                setProgramaDestino('')
                clearError('participanteId')
              }}
            >
              {elegibles.map((p) => (
                <option key={p.id} value={p.id}>
                  {getApellidosYNombres(p)} — {p.cedula} ({p.condicionAcademica})
                </option>
              ))}
            </Select>
            {selectedParticipante && (
              <p className="mt-1 text-xs text-ink-muted tabular-nums">
                {selectedParticipante.programa} · Cohorte{' '}
                {selectedParticipante.cohorte} · Índice{' '}
                {selectedParticipante.trayectoria.indiceAcademico.toFixed(2)}
              </p>
            )}
            <FieldError message={errors.participanteId} iconSize={12} />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="mov-tipo" required className="mb-1">
                Tipo de movimiento
              </Label>
              <Select
                id="mov-tipo"
                value={tipo}
                onChange={(e) => {
                  setTipo(e.target.value)
                  clearError('programaDestino')
                }}
              >
                {TIPOS_MOVIMIENTO.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="mov-periodo" required className="mb-1">
                Período académico
              </Label>
              <Select
                id="mov-periodo"
                value={periodo}
                onChange={(e) => setPeriodo(e.target.value)}
              >
                {PERIODOS_ACADEMICOS.map((per) => (
                  <option key={per} value={per}>
                    {per}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {tipo === 'Retiro' && (
            <div>
              <Label htmlFor="mov-causal" required className="mb-1">
                Causal de retiro
              </Label>
              <Select
                id="mov-causal"
                value={causal}
                onChange={(e) => setCausal(e.target.value)}
              >
                {CAUSALES_RETIRO.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </div>
          )}

          {tipo === 'Cambio de Programa' && (
            <div>
              <Label htmlFor="mov-destino" required className="mb-1">
                Programa de destino
              </Label>
              <Select
                id="mov-destino"
                value={programaDestino}
                error={Boolean(errors.programaDestino)}
                onChange={(e) => {
                  setProgramaDestino(e.target.value)
                  clearError('programaDestino')
                }}
              >
                <option value="">Seleccionar programa destino...</option>
                {programasDestinoDisponibles.map((prog) => (
                  <option key={prog} value={prog}>
                    {prog}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.programaDestino} iconSize={12} />
            </div>
          )}

          {avisoRegla && (
            <div
              className={
                avisoRegla.permitido
                  ? 'flex items-start gap-2 rounded-[var(--radius-md)] border border-success-border bg-success-bg px-3 py-2.5 text-xs font-medium text-success'
                  : 'flex items-start gap-2 rounded-[var(--radius-md)] border border-warning-border bg-warning-bg px-3 py-2.5 text-xs font-medium text-warning'
              }
            >
              {avisoRegla.permitido ? (
                <CheckCircle2
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
              ) : (
                <AlertTriangle
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
              )}
              <span>{avisoRegla.motivo}</span>
            </div>
          )}

          <div>
            <Label htmlFor="mov-motivo" required className="mb-1">
              Motivo / Justificación de la solicitud
            </Label>
            <Textarea
              id="mov-motivo"
              rows={3}
              value={motivo}
              error={Boolean(errors.motivo)}
              onChange={(e) => {
                setMotivo(e.target.value)
                clearError('motivo')
              }}
              placeholder="Detalla la exposición de motivos y documentos de soporte consignados..."
            />
            <FieldError message={errors.motivo} iconSize={12} />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            Registrar Solicitud
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
