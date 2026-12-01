import { useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { Textarea } from '../../../../components/ui/Textarea'
import { getApellidosYNombres } from '../../../../utils/personFormatters'

const DICTAMEN_OPCIONES = [
  { value: 'Aprobado', label: 'Aprobado' },
  {
    value: 'Aprobado con Observaciones',
    label: 'Aprobado con Observaciones (15 días hábiles)',
  },
  { value: 'No Aprobado', label: 'No Aprobado' },
]

export function RevisionProyectoModal({ expediente, onClose, onConfirm }) {
  const [dictamen, setDictamen] = useState('Aprobado')
  const [fechaDictamen, setFechaDictamen] = useState(() =>
    new Date().toISOString().slice(0, 10),
  )
  const [observaciones, setObservaciones] = useState('')
  const [errorObs, setErrorObs] = useState('')

  const requiereObservaciones = dictamen !== 'Aprobado'

  const handleSubmit = (event) => {
    event.preventDefault()
    if (requiereObservaciones && !observaciones.trim()) {
      setErrorObs('Ingresa las observaciones del jurado.')
      return
    }

    onConfirm(expediente.id, {
      tipoRevision: 'Proyecto',
      dictamen,
      observaciones: observaciones.trim(),
      fechaDictamen,
    })
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="xl"
      ariaLabelledBy="revision-proyecto-title"
    >
      <Modal.Header>
        <div className="min-w-0">
          <h2
            id="revision-proyecto-title"
            className="font-serif text-xl font-semibold text-ink"
          >
            Dictamen de Proyecto
          </h2>
          <p className="mt-0.5 truncate text-xs text-ink-secondary">
            {expediente.codigo} · {getApellidosYNombres(expediente.participante)}
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <Modal.Body className="space-y-3.5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="rev-dictamen" required>
                Resultado del Jurado
              </Label>
              <Select
                id="rev-dictamen"
                value={dictamen}
                onChange={(e) => {
                  setDictamen(e.target.value)
                  if (errorObs) setErrorObs('')
                }}
                className="mt-1"
              >
                {DICTAMEN_OPCIONES.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="rev-fecha" required>
                Fecha de Dictamen
              </Label>
              <Input
                id="rev-fecha"
                type="date"
                value={fechaDictamen}
                onChange={(e) => setFechaDictamen(e.target.value)}
                className="mt-1 tabular-nums"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="rev-obs" required={requiereObservaciones}>
              Observaciones del Jurado
            </Label>
            <Textarea
              id="rev-obs"
              rows={3}
              value={observaciones}
              error={Boolean(errorObs)}
              onChange={(e) => {
                setObservaciones(e.target.value)
                if (errorObs) setErrorObs('')
              }}
              placeholder={
                dictamen === 'Aprobado con Observaciones'
                  ? 'Correcciones requeridas (plazo: 15 días hábiles)...'
                  : 'Síntesis del dictamen...'
              }
              className="mt-1"
            />
            <FieldError message={errorObs} />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            Registrar Dictamen
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
