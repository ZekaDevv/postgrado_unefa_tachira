import { useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Modal } from '../../../../components/ui/Modal'
import { Textarea } from '../../../../components/ui/Textarea'
import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../../utils/personFormatters'
import { getReglasNivel } from '../../utils/investigacionSelectors'

export function EntrevistaPrivadaModal({ expediente, onClose, onConfirm }) {
  const reglas = getReglasNivel(expediente?.nivel)
  const esEspecializacion = expediente?.nivel === 'Especialización'
  const prev = expediente?.entrevistaPrivada

  const [rusticosConsignados, setRusticosConsignados] = useState(
    () =>
      expediente?.proyecto?.rusticosConsignados || reglas.ejemplaresRusticos,
  )
  const [fechaRusticos, setFechaRusticos] = useState(
    () =>
      expediente?.proyecto?.fechaConsignacionRusticos ||
      new Date().toISOString().slice(0, 10),
  )
  const [fechaEntrevista, setFechaEntrevista] = useState(
    () => prev?.fecha || new Date().toISOString().slice(0, 10),
  )
  const [porEscrito, setPorEscrito] = useState(
    () => Boolean(prev?.observacionesPorEscrito),
  )
  const [numeroActa, setNumeroActa] = useState(() => prev?.numeroActa ?? '')
  const [obsEstructurales, setObsEstructurales] = useState(
    () => prev?.observacionesEstructurales ?? '',
  )
  const [obsNoEstructurales, setObsNoEstructurales] = useState(
    () => prev?.observacionesNoEstructurales ?? '',
  )
  const [plazoEntrega, setPlazoEntrega] = useState(
    () => prev?.plazoEntregaAcordado ?? '',
  )
  const [errorActa, setErrorActa] = useState('')

  const construirAsistentes = () => {
    const lista = []
    if (expediente?.tutor) lista.push(getNombreCompleto(expediente.tutor))
    for (const m of expediente?.jurado?.principales ?? []) {
      if (!m.inhibido) lista.push(getNombreCompleto(m))
    }
    return lista
  }

  const enviarActa = (resultado) => {
    if (!esEspecializacion && !numeroActa.trim()) {
      setErrorActa('Indica el número de acta.')
      return
    }
    onConfirm(expediente.id, {
      fecha: fechaEntrevista,
      modalidad: porEscrito ? 'Por escrito' : 'Presencial',
      asistentes: construirAsistentes(),
      resultado,
      numeroActa: numeroActa.trim() || `EP-ESP-${expediente.codigo}`,
      observacionesPorEscrito: porEscrito,
      observacionesEstructurales: obsEstructurales.trim(),
      observacionesNoEstructurales: obsNoEstructurales.trim(),
      plazoEntregaAcordado: plazoEntrega || null,
      rusticosConsignados,
      fechaConsignacionRusticos: fechaRusticos,
      observaciones:
        obsEstructurales.trim() || obsNoEstructurales.trim() || 'Acta registrada.',
    })
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="2xl"
      ariaLabelledBy="entrevista-privada-title"
    >
      <Modal.Header>
        <div className="min-w-0">
          <h2
            id="entrevista-privada-title"
            className="font-serif text-xl font-semibold text-ink"
          >
            {esEspecializacion
              ? 'Verificación Previa a Defensa'
              : 'Rústicos y Entrevista Privada'}
          </h2>
          <p className="mt-0.5 truncate text-xs text-ink-secondary">
            {expediente.codigo} · {getApellidosYNombres(expediente.participante)}
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        {esEspecializacion ? (
          <div className="space-y-3">
            <p className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle px-3.5 py-2.5 text-xs text-ink-secondary">
              Especialización no requiere entrevista privada reglamentaria.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="ep-esp-rusticos">
                  Ejemplares rústicos recibidos (requeridos:{' '}
                  {reglas.ejemplaresRusticos})
                </Label>
                <Input
                  id="ep-esp-rusticos"
                  type="number"
                  min={0}
                  max={10}
                  value={rusticosConsignados}
                  onChange={(e) => setRusticosConsignados(e.target.value)}
                  className="mt-1 tabular-nums"
                />
              </div>
              <div>
                <Label htmlFor="ep-esp-fecha">Fecha de consignación</Label>
                <Input
                  id="ep-esp-fecha"
                  type="date"
                  value={fechaRusticos}
                  onChange={(e) => setFechaRusticos(e.target.value)}
                  className="mt-1 tabular-nums"
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="ep-rusticos">
                  Ejemplares rústicos recibidos (requeridos:{' '}
                  {reglas.ejemplaresRusticos})
                </Label>
                <Input
                  id="ep-rusticos"
                  type="number"
                  min={0}
                  max={12}
                  value={rusticosConsignados}
                  onChange={(e) => setRusticosConsignados(e.target.value)}
                  className="mt-1 tabular-nums"
                />
              </div>
              <div>
                <Label htmlFor="ep-fecha-rusticos">
                  Fecha de recepción de rústicos
                </Label>
                <Input
                  id="ep-fecha-rusticos"
                  type="date"
                  value={fechaRusticos}
                  onChange={(e) => setFechaRusticos(e.target.value)}
                  className="mt-1 tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <Label htmlFor="ep-fecha">Fecha de Entrevista Privada</Label>
                <Input
                  id="ep-fecha"
                  type="date"
                  value={fechaEntrevista}
                  onChange={(e) => setFechaEntrevista(e.target.value)}
                  className="mt-1 tabular-nums"
                />
              </div>

              <div>
                <Label htmlFor="ep-acta" required>
                  Número de Acta
                </Label>
                <Input
                  id="ep-acta"
                  value={numeroActa}
                  error={Boolean(errorActa)}
                  onChange={(e) => {
                    setNumeroActa(e.target.value)
                    if (errorActa) setErrorActa('')
                  }}
                  placeholder="Acta 2026-021"
                  className="mt-1 font-mono"
                />
                <FieldError message={errorActa} />
              </div>

              <div>
                <Label htmlFor="ep-plazo">Plazo Acordado</Label>
                <Input
                  id="ep-plazo"
                  type="date"
                  value={plazoEntrega}
                  onChange={(e) => setPlazoEntrega(e.target.value)}
                  className="mt-1 tabular-nums"
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3 py-2 text-xs text-ink">
              <input
                type="checkbox"
                checked={porEscrito}
                onChange={(e) => setPorEscrito(e.target.checked)}
                className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
              />
              <span>Observaciones enviadas por escrito (opción excepcional)</span>
            </label>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="ep-estructurales">
                  Observaciones Estructurales
                </Label>
                <Textarea
                  id="ep-estructurales"
                  rows={3}
                  value={obsEstructurales}
                  onChange={(e) => setObsEstructurales(e.target.value)}
                  placeholder="Coherencia metodológica, resultados..."
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="ep-no-estructurales">
                  Observaciones No Estructurales
                </Label>
                <Textarea
                  id="ep-no-estructurales"
                  rows={3}
                  value={obsNoEstructurales}
                  onChange={(e) => setObsNoEstructurales(e.target.value)}
                  placeholder="Redacción, citas, formato..."
                  className="mt-1"
                />
              </div>
            </div>
          </>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        {!esEspecializacion && (
          <Button
            type="button"
            variant="secondary"
            onClick={() => enviarActa('Correcciones Previas a Defensa')}
          >
            Guardar Observaciones
          </Button>
        )}
        <Button
          type="button"
          variant="primary"
          onClick={() => enviarActa('Apto para Defensa')}
        >
          {esEspecializacion
            ? 'Marcar Apto para Defensa'
            : 'Cerrar Acta y Marcar Apto para Defensa'}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
