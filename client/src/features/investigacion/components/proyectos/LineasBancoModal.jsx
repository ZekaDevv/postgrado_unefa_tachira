import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { PROGRAMAS_INVESTIGACION } from '../../constants/investigacionConstants'

export function LineasBancoModal({ isOpen, onClose }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      ariaLabelledBy="lineas-oficiales-title"
    >
      <Modal.Header>
        <h2
          id="lineas-oficiales-title"
          className="font-serif text-xl font-semibold text-ink"
        >
          Líneas Oficiales
        </h2>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <Modal.Body>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {PROGRAMAS_INVESTIGACION.map((prog) => (
            <section
              key={prog.id}
              className="border border-edge bg-surface p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-ink-secondary">
                  {prog.nivel}
                </span>
                <span className="text-xs text-ink-muted tabular-nums">
                  Máximo {prog.reglas.maxPaginasProyecto} páginas ·{' '}
                  {prog.reglas.ejemplaresProyecto} ejemplares anillados
                </span>
              </div>
              <h3 className="mt-1 text-sm font-semibold text-ink">
                {prog.nombre}
              </h3>
              <p className="mt-0.5 text-xs text-ink-muted">
                {prog.reglas.tipoProducto}
              </p>
              <ul className="mt-2.5 space-y-1.5 border-t border-edge pt-2.5 text-xs text-ink-secondary">
                {prog.lineasInvestigacion.map((linea) => (
                  <li key={linea} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted"
                    />
                    <span>{linea}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button type="button" variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
