import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { AlertCircle, AlertTriangle, CheckCircle2, X } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Label } from '../../components/ui/Label'
import {
  CAUSALES_RETIRO,
  NOMBRES_PROGRAMAS,
  PERIODOS_ACADEMICOS,
  REGLAS_NORMATIVAS,
  TIPOS_MOVIMIENTO,
} from './participantesConstants'
import {
  getApellidosYNombres,
  getPermanenciaResumen,
  puedeCambiarPrograma,
} from './useParticipantes'

export function MovimientoFormModal({ participantes = [], onClose, onSave }) {
  const titleId = useId()
  const previousFocusRef = useRef(null)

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

  useEffect(() => {
    previousFocusRef.current = document.activeElement
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus?.()
    }
  }, [onClose])

  const selectedParticipante = useMemo(
    () => elegibles.find((p) => p.id === participanteId) ?? null,
    [elegibles, participanteId],
  )

  const programasDestinoDisponibles = useMemo(() => {
    if (!selectedParticipante) return NOMBRES_PROGRAMAS
    return NOMBRES_PROGRAMAS.filter((p) => p !== selectedParticipante.programa)
  }, [selectedParticipante])

  const validacionCambio = useMemo(() => {
    if (tipo !== 'Cambio de Programa' || !selectedParticipante) return null
    return puedeCambiarPrograma(selectedParticipante)
  }, [tipo, selectedParticipante])

  const validacionReingreso = useMemo(() => {
    if (tipo !== 'Reingreso' || !selectedParticipante) return null
    const permanencia = getPermanenciaResumen(selectedParticipante)
    if (permanencia.estado === 'Vencida') {
      return {
        permitido: false,
        motivo: `El tiempo máximo de permanencia venció el ${permanencia.fechaLimite}.`,
      }
    }
    const fueAcademico =
      selectedParticipante.condicionAcademica === 'Suspendido' ||
      selectedParticipante.movimientos.some(
        (m) =>
          m.estado === 'Aprobado' &&
          (m.tipo === 'Suspensión Académica' ||
            (m.tipo === 'Retiro' && m.causal === 'Motivos académicos')),
      )
    if (
      fueAcademico &&
      selectedParticipante.reingresosAcademicosRealizados >=
        REGLAS_NORMATIVAS.MAX_REINGRESOS_ACADEMICOS
    ) {
      return {
        permitido: false,
        motivo:
          'Ya agotó el único reingreso permitido tras retiro o suspensión académica.',
      }
    }
    return {
      permitido: true,
      motivo: 'Elegible para reingreso dentro del tiempo máximo de permanencia.',
    }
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
      nextErrors.motivo =
        'Describe el motivo o justificación de la solicitud.'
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

  const selectClasses =
    'h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent'

  const avisoRegla = validacionCambio || validacionReingreso

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg">
        <div className="flex items-start justify-between gap-4 border-b border-edge px-6 py-4">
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
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario de movimiento"
            className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
          noValidate
        >
          <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
            <div>
              <Label htmlFor="mov-participante" required className="mb-1">
                Participante
              </Label>
              <select
                id="mov-participante"
                value={participanteId}
                onChange={(e) => {
                  setParticipanteId(e.target.value)
                  setProgramaDestino('')
                  clearError('participanteId')
                }}
                className={selectClasses}
              >
                {elegibles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {getApellidosYNombres(p)} — {p.cedula} ({p.condicionAcademica})
                  </option>
                ))}
              </select>
              {selectedParticipante && (
                <p className="mt-1 text-xs text-ink-muted tabular-nums">
                  {selectedParticipante.programa} · Cohorte{' '}
                  {selectedParticipante.cohorte} · Índice{' '}
                  {selectedParticipante.trayectoria.indiceAcademico.toFixed(2)}
                </p>
              )}
              {errors.participanteId && (
                <p
                  role="alert"
                  className="mt-1 flex items-center gap-1 text-xs text-danger"
                >
                  <AlertCircle size={12} aria-hidden="true" />
                  {errors.participanteId}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="mov-tipo" required className="mb-1">
                  Tipo de movimiento
                </Label>
                <select
                  id="mov-tipo"
                  value={tipo}
                  onChange={(e) => {
                    setTipo(e.target.value)
                    clearError('programaDestino')
                  }}
                  className={selectClasses}
                >
                  {TIPOS_MOVIMIENTO.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="mov-periodo" required className="mb-1">
                  Período académico
                </Label>
                <select
                  id="mov-periodo"
                  value={periodo}
                  onChange={(e) => setPeriodo(e.target.value)}
                  className={selectClasses}
                >
                  {PERIODOS_ACADEMICOS.map((per) => (
                    <option key={per} value={per}>
                      {per}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {tipo === 'Retiro' && (
              <div>
                <Label htmlFor="mov-causal" required className="mb-1">
                  Causal de retiro
                </Label>
                <select
                  id="mov-causal"
                  value={causal}
                  onChange={(e) => setCausal(e.target.value)}
                  className={selectClasses}
                >
                  {CAUSALES_RETIRO.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {tipo === 'Cambio de Programa' && (
              <div>
                <Label htmlFor="mov-destino" required className="mb-1">
                  Programa de destino
                </Label>
                <select
                  id="mov-destino"
                  value={programaDestino}
                  onChange={(e) => {
                    setProgramaDestino(e.target.value)
                    clearError('programaDestino')
                  }}
                  className={selectClasses}
                >
                  <option value="">Seleccionar programa destino...</option>
                  {programasDestinoDisponibles.map((prog) => (
                    <option key={prog} value={prog}>
                      {prog}
                    </option>
                  ))}
                </select>
                {errors.programaDestino && (
                  <p
                    role="alert"
                    className="mt-1 flex items-center gap-1 text-xs text-danger"
                  >
                    <AlertCircle size={12} aria-hidden="true" />
                    {errors.programaDestino}
                  </p>
                )}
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
              <textarea
                id="mov-motivo"
                rows={3}
                value={motivo}
                onChange={(e) => {
                  setMotivo(e.target.value)
                  clearError('motivo')
                }}
                placeholder="Detalla la exposición de motivos y documentos de soporte consignados..."
                className="w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 py-2 text-sm text-ink shadow-xs transition-colors duration-150 placeholder:text-ink-muted focus-visible:border-accent"
              />
              {errors.motivo && (
                <p
                  role="alert"
                  className="mt-1 flex items-center gap-1 text-xs text-danger"
                >
                  <AlertCircle size={12} aria-hidden="true" />
                  {errors.motivo}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-edge bg-surface-subtle/40 px-6 py-3.5">
            <Button variant="secondary" size="md" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary" size="md">
              Registrar Solicitud
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
