import { useId, useRef } from 'react'
import { Mail, Pencil, ShieldCheck, UserCheck } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { getNombreCompleto } from '../../../../utils/personFormatters'
import { ROLES_SISTEMA } from '../../constants/administracionConstants'
import {
  EstadoActivoBadge,
  RolUsuarioBadge,
} from '../shared/AdministracionBadges'

export function UsuarioDetalleModal({ usuario, onClose, onEdit }) {
  const titleId = useId()
  const closeRef = useRef(null)

  if (!usuario) return null

  const nombre = getNombreCompleto(usuario)
  const rolMeta = ROLES_SISTEMA.find((r) => r.id === usuario.rol)

  return (
    <Modal
      isOpen
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeRef}
      size="lg"
      className="max-h-[90dvh]"
    >
      <Modal.Header className="items-start py-5">
        <div className="flex min-w-0 items-start gap-4">
          <PersonAvatar
            src={usuario.fotoUrl}
            name={nombre}
            variant="carnet"
            size="lg"
          />
          <div className="min-w-0 space-y-1.5">
            <h2
              id={titleId}
              className="font-serif text-xl font-semibold tracking-tight text-ink"
            >
              {nombre}
            </h2>
            <p className="font-mono text-xs text-ink tabular-nums">
              {usuario.id} · @{usuario.usuario} · {usuario.cedula}
            </p>
            <p className="text-sm font-medium text-ink">{usuario.cargo}</p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <EstadoActivoBadge activo={usuario.activo} />
              <RolUsuarioBadge rol={usuario.rol} />
            </div>
          </div>
        </div>
        <Modal.CloseButton
          ref={closeRef}
          onClick={onClose}
          ariaLabel="Cerrar ficha de usuario"
        />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">
              Correo Institucional
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink">
              <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
              <span className="truncate">{usuario.correo}</span>
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">
              Alcance Operativo
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-ink">
              <UserCheck size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{usuario.programaAsignado}</span>
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">
              Núcleo
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">
              {usuario.nucleo || 'Núcleo Táchira'}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">
              Último Acceso
            </p>
            <p className="mt-1.5 font-mono text-sm text-ink tabular-nums">
              {usuario.ultimoAcceso}
            </p>
          </div>
        </div>

        <div className="rounded-[var(--radius-md)] border border-edge p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink uppercase">
            <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Perfil de Seguridad Asignado</span>
          </div>
          {rolMeta?.descripcion && (
            <p className="mt-2 text-sm text-ink">{rolMeta.descripcion}</p>
          )}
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
