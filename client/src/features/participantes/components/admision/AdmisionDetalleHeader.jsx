import { Modal } from '../../../../components/ui/Modal'
import { cn } from '../../../../utils/cn'
import { PersonaAvatar } from '../../../personal-academico/components/shared/PersonaAvatar'
import { getApellidosYNombres } from '../../utils/participantesSelectors'

function formatProcedenciaCompleta(origen) {
  if (origen === 'UNEFA') return 'Egresado UNEFA'
  if (origen === 'Extranjero') return 'Universidad Extranjera'
  return 'Universidad Nacional'
}

function HeaderDataField({ label, value, mono = false }) {
  return (
    <div className="min-w-0 space-y-0.5">
      <span className="block text-[11px] font-medium tracking-wide text-ink-muted uppercase">
        {label}
      </span>
      <span
        className={cn(
          'block text-xs font-semibold text-ink sm:text-sm',
          mono && 'font-mono tabular-nums',
        )}
      >
        {value || '—'}
      </span>
    </div>
  )
}

export function AdmisionDetalleHeader({
  titleId,
  closeButtonRef,
  onClose,
  participante,
}) {
  const apellidosNombres = getApellidosYNombres(participante)

  return (
    <Modal.Header className="items-start py-4.5">
      <div className="flex min-w-0 flex-1 items-start gap-4">
        <PersonaAvatar person={participante} size="lg" />

        <div className="min-w-0 flex-1">
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {apellidosNombres}
          </h2>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {participante.programa} · Cohorte {participante.cohorte} · Período{' '}
            {participante.periodoIngreso}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-4">
            <HeaderDataField
              label="Expediente"
              value={participante.expediente}
              mono
            />
            <HeaderDataField label="Cédula" value={participante.cedula} mono />
            <HeaderDataField
              label="Estado"
              value={participante.admision.estado}
            />
            <HeaderDataField
              label="Procedencia"
              value={formatProcedenciaCompleta(participante.origenTitulo)}
            />
          </div>
        </div>
      </div>

      <Modal.CloseButton
        ref={closeButtonRef}
        onClick={onClose}
        ariaLabel="Cerrar ficha de admisión"
        className="h-8 w-8"
      />
    </Modal.Header>
  )
}
