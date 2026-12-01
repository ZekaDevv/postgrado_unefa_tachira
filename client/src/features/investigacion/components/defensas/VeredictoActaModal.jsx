import { useMemo, useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Textarea } from '../../../../components/ui/Textarea'
import { getApellidosYNombres } from '../../../../utils/personFormatters'
import { getEvaluadoresActivosJurado } from '../../hooks/useDefensasVeredictosView'
import { addDaysIso } from '../../utils/investigacionDefensaMutations'
import {
  calcularNotaArt110,
  getReglasNivel,
} from '../../utils/investigacionSelectors'
import {
  VeredictoCalificacionesPanel,
  VeredictoCierreFields,
} from './VeredictoDeliberacionFields'

export function VeredictoActaModal({ expediente, onClose, onConfirm }) {
  const reglas = getReglasNivel(expediente?.nivel)
  const evaluadores = useMemo(
    () => getEvaluadoresActivosJurado(expediente),
    [expediente],
  )
  const veredictoPrevio = expediente?.veredicto

  const [notas, setNotas] = useState(() => {
    const mapaPrevio = new Map(
      (veredictoPrevio?.calificaciones ?? []).map((c) => [
        c.personalId || c.nombre,
        c.nota,
      ]),
    )
    return evaluadores.map((ev) => ({
      personalId: ev.personalId,
      cedula: ev.cedula,
      nombre: ev.nombre,
      rol: ev.rol,
      nota: mapaPrevio.get(ev.personalId) ?? mapaPrevio.get(ev.nombre) ?? '',
    }))
  })

  const [fechaVeredicto, setFechaVeredicto] = useState(
    () =>
      veredictoPrevio?.fechaVeredicto ||
      expediente?.defensa?.fecha ||
      new Date().toISOString().slice(0, 10),
  )
  const [numeroActa, setNumeroActa] = useState(
    () => veredictoPrevio?.numeroActa ?? '',
  )
  const [menciones, setMenciones] = useState(
    () => veredictoPrevio?.menciones ?? [],
  )
  const [nuevaEntregaTresMeses, setNuevaEntregaTresMeses] = useState(
    () => Boolean(veredictoPrevio?.nuevaEntregaTresMeses),
  )
  const [tomoConsignado, setTomoConsignado] = useState(
    () => Boolean(expediente?.proyecto?.tomoFinalConsignado),
  )
  const [cdConsignado, setCdConsignado] = useState(
    () => Boolean(expediente?.proyecto?.cdBibliotecaConsignado),
  )
  const [copiasEntregadas, setCopiasEntregadas] = useState(
    () => Boolean(veredictoPrevio?.copiasActaEntregadas),
  )
  const [observaciones, setObservaciones] = useState(
    () => veredictoPrevio?.observaciones ?? '',
  )
  const [errors, setErrors] = useState({})

  const calificacionesCompletas = notas.every(
    (item) =>
      item.nota !== '' &&
      item.nota !== null &&
      !Number.isNaN(Number(item.nota)) &&
      Number(item.nota) >= 0 &&
      Number(item.nota) <= 20,
  )

  const calculoArt110 = useMemo(
    () =>
      calificacionesCompletas
        ? calcularNotaArt110(notas)
        : {
            promedioExacto: null,
            notaDefinitiva: null,
            notaEnLetras: '',
            aprobado: false,
          },
    [notas, calificacionesCompletas],
  )

  const fechaLimiteTomo = addDaysIso(
    fechaVeredicto,
    reglas.diasEntregaTomoCorregido,
  )

  const toggleMencion = (mencion) => {
    setMenciones((prev) =>
      prev.includes(mencion)
        ? prev.filter((item) => item !== mencion)
        : [...prev, mencion],
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!calificacionesCompletas) {
      nextErrors.notas =
        'Ingresa una calificación válida entre 0 y 20 para cada miembro evaluador.'
    }
    if (!numeroActa.trim()) {
      nextErrors.numeroActa = 'Ingresa el número de acta de evaluación.'
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onConfirm(expediente.id, {
      calificaciones: notas.map((item) => ({
        personalId: item.personalId,
        cedula: item.cedula,
        nombre: item.nombre,
        rol: item.rol,
        nota: Number(item.nota),
      })),
      menciones: calculoArt110.aprobado ? menciones : [],
      observaciones: observaciones.trim(),
      numeroActa: numeroActa.trim(),
      fechaVeredicto,
      nuevaEntregaTresMeses: !calculoArt110.aprobado && nuevaEntregaTresMeses,
      copiasActaEntregadas: copiasEntregadas,
      tomoConsignado,
      cdConsignado,
    })
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="2xl"
      ariaLabelledBy="veredicto-modal-title"
    >
      <Modal.Header>
        <div className="min-w-0">
          <h2
            id="veredicto-modal-title"
            className="font-serif text-xl font-semibold text-ink"
          >
            Deliberación, Calificación y Acta de Veredicto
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
          <VeredictoCalificacionesPanel
            notas={notas}
            errorNotas={errors.notas}
            calculoArt110={calculoArt110}
            onNotaChange={(index, value) => {
              const next = [...notas]
              next[index] = { ...next[index], nota: value }
              setNotas(next)
              setErrors((prev) => ({ ...prev, notas: undefined }))
            }}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="ver-acta" required>
                Número de Acta de Evaluación
              </Label>
              <Input
                id="ver-acta"
                value={numeroActa}
                error={Boolean(errors.numeroActa)}
                onChange={(e) => {
                  setNumeroActa(e.target.value)
                  setErrors((prev) => ({ ...prev, numeroActa: undefined }))
                }}
                placeholder="Acta de Defensa 2026-018"
                className="mt-1 font-mono"
              />
              <FieldError message={errors.numeroActa} />
            </div>

            <div>
              <Label htmlFor="ver-fecha" required>
                Fecha del Veredicto
              </Label>
              <Input
                id="ver-fecha"
                type="date"
                value={fechaVeredicto}
                onChange={(e) => setFechaVeredicto(e.target.value)}
                className="mt-1 tabular-nums"
              />
            </div>
          </div>

          <VeredictoCierreFields
            aprobado={calculoArt110.aprobado}
            notaCalculada={calculoArt110.notaDefinitiva}
            menciones={menciones}
            onToggleMencion={toggleMencion}
            fechaLimiteTomo={fechaLimiteTomo}
            tomoConsignado={tomoConsignado}
            onTomoChange={setTomoConsignado}
            cdConsignado={cdConsignado}
            onCdChange={setCdConsignado}
            copiasEntregadas={copiasEntregadas}
            onCopiasChange={setCopiasEntregadas}
            copiasActa={reglas.copiasActa}
            nuevaEntregaTresMeses={nuevaEntregaTresMeses}
            onNuevaEntregaChange={setNuevaEntregaTresMeses}
          />

          <div>
            <Label htmlFor="ver-obs">Observaciones del Acta</Label>
            <Textarea
              id="ver-obs"
              rows={2}
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              placeholder="Acuerdos del jurado o condiciones para la entrega del tomo..."
              className="mt-1"
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            Guardar Acta y Veredicto
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
