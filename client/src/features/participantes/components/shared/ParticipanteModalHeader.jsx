import { Modal } from '../../../../components/ui/Modal'
import { PersonAvatar } from '../../../../components/ui/PersonAvatar'
import { getApellidosYNombres } from '../../utils/participantesSelectors'

export function ParticipanteModalHeader({
  titleId,
  closeButtonRef,
  onClose,
  closeAriaLabel,
  participante,
  metaLine,
  programLine,
  badges,
}) {
  return (
    <Modal.Header className="items-start py-5">
      <div className="flex min-w-0 items-start gap-4">
        <PersonAvatar
          src={participante.fotoUrl}
          name={`${participante.nombres} ${participante.apellidos}`}
          variant="carnet"
          size="lg"
        />
        <div className="min-w-0 space-y-1.5">
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {getApellidosYNombres(participante)}
          </h2>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink tabular-nums">
            {metaLine}
          </div>
          <p className="text-sm font-medium text-ink">{programLine}</p>
          {badges && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {badges}
            </div>
          )}
        </div>
      </div>

      <Modal.CloseButton
        ref={closeButtonRef}
        onClick={onClose}
        ariaLabel={closeAriaLabel}
      />
    </Modal.Header>
  )
}
