import { useMemo, useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../../utils/personFormatters'
import { usePersonalAcademico } from '../../../personal-academico/hooks/usePersonalAcademico'
import { getReglasNivel } from '../../utils/investigacionSelectors'
import { JuradoDocenteSelect } from './JuradoDocenteSelect'

function buildInitialJuradoState(expediente) {
  const reglas = getReglasNivel(expediente?.nivel)
  const principalesActivos = (expediente?.jurado?.principales ?? []).filter(
    (m) => !m.inhibido,
  )
  const suplentesActivos = (expediente?.jurado?.suplentes ?? []).filter(
    (m) => !m.inhibido,
  )

  return {
    actaDesignacion: expediente?.jurado?.actaDesignacion ?? '',
    presidenteId: principalesActivos[0]?.personalId ?? '',
    adicionalesIds: Array.from(
      { length: Math.max(0, reglas.jurado.principales - 1) },
      (_, idx) => principalesActivos[idx + 1]?.personalId ?? '',
    ),
    suplentesIds: Array.from(
      { length: reglas.jurado.suplentes },
      (_, idx) => suplentesActivos[idx]?.personalId ?? '',
    ),
  }
}

export function JuradoFormModal({ expediente, onClose, onConfirm }) {
  const { personal } = usePersonalAcademico()
  const reglas = getReglasNivel(expediente?.nivel)
  const [state, setState] = useState(() => buildInitialJuradoState(expediente))
  const [errorActa, setErrorActa] = useState('')

  const existentesIds = useMemo(() => {
    const p = expediente?.jurado?.principales ?? []
    const s = expediente?.jurado?.suplentes ?? []
    return new Set([...p, ...s].map((m) => m.personalId).filter(Boolean))
  }, [expediente])

  const docentesJurado = useMemo(
    () =>
      personal.filter(
        (doc) =>
          (doc.roles.includes('Jurado') && doc.disponible) ||
          existentesIds.has(doc.id),
      ),
    [personal, existentesIds],
  )

  const personalMap = useMemo(
    () => new Map(personal.map((doc) => [doc.id, doc])),
    [personal],
  )

  const tutorId = expediente?.tutor?.personalId ?? ''
  const selectedIds = [
    state.presidenteId,
    ...state.adicionalesIds,
    ...state.suplentesIds,
  ].filter(Boolean)

  const hayDuplicados = useMemo(() => {
    const vistos = new Set(tutorId ? [tutorId] : [])
    for (const id of selectedIds) {
      if (vistos.has(id)) return true
      vistos.add(id)
    }
    return false
  }, [selectedIds, tutorId])

  const faltaExternoDoctorado = useMemo(() => {
    if (expediente?.nivel !== 'Doctorado') return false
    const principalesIds = [state.presidenteId, ...state.adicionalesIds].filter(
      Boolean,
    )
    if (principalesIds.length < reglas.jurado.principales) return false
    const tieneExterno =
      expediente?.tutor?.procedencia === 'Externo' ||
      principalesIds.some(
        (id) => personalMap.get(id)?.procedencia === 'Externo',
      )
    return !tieneExterno
  }, [
    expediente,
    state.presidenteId,
    state.adicionalesIds,
    reglas.jurado.principales,
    personalMap,
  ])

  const camposCompletos =
    Boolean(state.presidenteId) &&
    state.adicionalesIds.every(Boolean) &&
    state.suplentesIds.every(Boolean)

  const toMiembro = (id, rolJurado) => {
    const doc = personalMap.get(id)
    if (!doc) return null
    return {
      personalId: doc.id,
      cedula: doc.cedula,
      nombres: doc.nombres,
      apellidos: doc.apellidos,
      gradoAcademico: doc.gradoAcademico,
      procedencia: doc.procedencia,
      institucionOrigen: doc.institucionOrigen,
      rolJurado,
      inhibido: false,
      motivoInhibicion: '',
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!state.actaDesignacion.trim()) {
      setErrorActa('Indica el número de acta o resolución.')
      return
    }
    if (!camposCompletos || hayDuplicados || faltaExternoDoctorado) return

    const principales = [
      toMiembro(state.presidenteId, 'Presidente'),
      ...state.adicionalesIds.map((id) => toMiembro(id, 'Principal')),
    ].filter(Boolean)

    const suplentes = state.suplentesIds
      .map((id) => toMiembro(id, 'Suplente'))
      .filter(Boolean)

    onConfirm(expediente.id, {
      principales,
      suplentes,
      actaDesignacion: state.actaDesignacion.trim(),
    })
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="2xl"
      ariaLabelledBy="jurado-modal-title"
    >
      <Modal.Header>
        <div>
          <h2
            id="jurado-modal-title"
            className="font-serif text-xl font-semibold text-ink"
          >
            Designar Jurado Evaluador
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {expediente.codigo} · {getApellidosYNombres(expediente.participante)}{' '}
            · {expediente.programa}
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <Modal.Body className="space-y-3.5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="jur-tutor">Tutor Vinculado</Label>
              <Input
                id="jur-tutor"
                value={
                  expediente.tutor
                    ? `${getNombreCompleto(expediente.tutor)} (${expediente.tutor.procedencia})`
                    : 'Sin tutor asignado'
                }
                disabled
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="jur-acta" required>
                Acta / Resolución
              </Label>
              <Input
                id="jur-acta"
                value={state.actaDesignacion}
                error={Boolean(errorActa)}
                onChange={(e) => {
                  setState((prev) => ({
                    ...prev,
                    actaDesignacion: e.target.value,
                  }))
                  if (errorActa) setErrorActa('')
                }}
                placeholder="Resolución 2026-125"
                className="mt-1 font-mono"
              />
              <FieldError message={errorActa} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <JuradoDocenteSelect
              id="jur-presidente"
              label="Presidente del Jurado"
              value={state.presidenteId}
              docentes={docentesJurado}
              onChange={(val) =>
                setState((prev) => ({ ...prev, presidenteId: val }))
              }
            />

            {state.adicionalesIds.map((val, idx) => (
              <JuradoDocenteSelect
                key={`princ-${idx}`}
                id={`jur-princ-${idx}`}
                label={`Miembro Principal ${idx + 2}`}
                value={val}
                docentes={docentesJurado}
                onChange={(nextVal) => {
                  const next = [...state.adicionalesIds]
                  next[idx] = nextVal
                  setState((prev) => ({ ...prev, adicionalesIds: next }))
                }}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-edge pt-3 sm:grid-cols-2">
            {state.suplentesIds.map((val, idx) => (
              <JuradoDocenteSelect
                key={`sup-${idx}`}
                id={`jur-sup-${idx}`}
                label={`Suplente ${idx + 1}`}
                value={val}
                docentes={docentesJurado}
                onChange={(nextVal) => {
                  const next = [...state.suplentesIds]
                  next[idx] = nextVal
                  setState((prev) => ({ ...prev, suplentesIds: next }))
                }}
              />
            ))}
          </div>

          {(hayDuplicados || faltaExternoDoctorado) && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-[var(--radius-md)] border border-edge-strong bg-surface-subtle px-3 py-2 text-xs text-ink"
            >
              <AlertTriangle
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0 text-ink-secondary"
              />
              <span>
                {hayDuplicados
                  ? 'No se puede repetir un docente dentro del mismo jurado evaluador.'
                  : 'En Doctorado es obligatorio incluir al menos un miembro Externo.'}
              </span>
            </div>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={!camposCompletos || hayDuplicados || faltaExternoDoctorado}
          >
            Guardar Jurado
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
