import { useId, useRef } from 'react'
import { Pencil } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { getNombreCompleto } from '../../../../utils/personFormatters'
import { ROL_LABELS } from '../../constants/administracionConstants'
import { EstadoActivoBadge } from '../shared/AdministracionBadges'

export function UsuarioDetalleModal({ usuario, onClose, onEdit }) {
  const titleId = useId()
  const closeRef = useRef(null)

  if (!usuario) return null

  const nombre = getNombreCompleto(usuario)

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeRef}
      size="lg"
      className="max-h-[90dvh]"
    >
      <Modal.Header>
        <h2
          id={titleId}
          className="font-serif text-xl font-semibold tracking-tight text-ink"
        >
          {nombre}
        </h2>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cerrar ficha de usuario"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Usuario y Cédula
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums">
              @{usuario.usuario} · {usuario.cedula}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Rol y Estado
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-ink">
              <span className="font-medium">
                {ROL_LABELS[usuario.rol] ?? usuario.rol}
              </span>
              <EstadoActivoBadge activo={usuario.activo} />
            </div>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Cargo Institucional
            </p>
            <p className="mt-1 text-sm text-ink">{usuario.cargo}</p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Correo Institucional
            </p>
            <p className="mt-1 truncate text-sm text-ink">{usuario.correo}</p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Alcance Operativo
            </p>
            <p className="mt-1 text-sm text-ink">
              {usuario.programaAsignado} · {usuario.nucleo || 'Núcleo Táchira'}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              Último Acceso
            </p>
            <p className="mt-1 font-mono text-sm text-ink tabular-nums">
              {usuario.ultimoAcceso}
            </p>
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer className="gap-2">
        <Button variant="secondary" size="md" onClick={onClose}>
          Cerrar
        </Button>
        <Button variant="primary" size="md" onClick={() => onEdit(usuario)}>
          <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Editar Cuenta</span>
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
