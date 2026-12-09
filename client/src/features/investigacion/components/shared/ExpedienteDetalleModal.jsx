import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { cn } from '../../../../utils/cn'
import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../../utils/personFormatters'
import { PersonaAvatar } from '../../../personal-academico/components/shared/PersonaAvatar'
import { getReglasNivel } from '../../utils/investigacionSelectors'
import { ExpedienteHistorialSection } from './ExpedienteHistorialSection'

const ETAPA_FORMAL_MAP = {
  'Propuesta en Comité': 'Propuesta en comité',
  'Tema Aprobado': 'Tema aprobado',
  'Proyecto en Desarrollo': 'Proyecto en desarrollo',
  'Proyecto Consignado': 'Proyecto consignado',
  'Jurado por Designar': 'Jurado por designar',
  'Proyecto en Revisión': 'Proyecto en revisión',
  'Correcciones de Proyecto': 'Correcciones de proyecto',
  'Rústico en Revisión': 'Rústico en revisión',
  'Entrevista Privada': 'Entrevista privada',
  'Apto para Defensa': 'Apto para defensa',
  'Defensa Programada': 'Defensa programada',
  'Suspendida / Reprogramada': 'Suspendida y reprogramada',
  'Aprobado (Pend. Tomo)': 'Pendiente de tomo corregido (10 días)',
  'Cerrado / Consignado': 'Cerrado y consignado en Secretaría',
  'No Aprobado': 'No aprobado',
}

function CampoFicha({ label, children, mono = false, accent = null }) {
  return (
    <div>
      <p className="text-xs font-medium tracking-wide text-ink-muted uppercase">
        {label}
      </p>
      <p
        className={cn(
          'mt-0.5 text-sm font-medium',
          accent === 'danger'
            ? 'text-danger'
            : accent === 'accent'
              ? 'text-accent'
              : 'text-ink',
          mono && 'font-mono tabular-nums',
        )}
      >
        {children}
      </p>
    </div>
  )
}

export function ExpedienteDetalleModal({ expediente, onClose, onEdit }) {
  const isOpen = Boolean(expediente)
  if (!isOpen) return null

  const reglas = getReglasNivel(expediente.nivel)
  const participanteNombre = getApellidosYNombres(expediente.participante)
  const tutor = expediente.tutor
  const tutorTexto = tutor
    ? `${tutor.gradoAcademico ? `${tutor.gradoAcademico} · ` : ''}${getNombreCompleto(tutor)}`
    : 'Sin tutor asignado'
  const etapaTexto = ETAPA_FORMAL_MAP[expediente.estado] ?? expediente.estado
  const etapaAccent =
    expediente.estado === 'No Aprobado'
      ? 'danger'
      : expediente.estado === 'Cerrado / Consignado' ||
          expediente.estado === 'Proyecto Consignado'
        ? 'accent'
        : null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      ariaLabelledBy="expediente-detalle-title"
    >
      <Modal.Header>
        <h2
          id="expediente-detalle-title"
          className="font-serif text-xl font-semibold text-ink"
        >
          Ficha de Expediente · {expediente.codigo}
        </h2>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <Modal.Body className="space-y-5">
        <section className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <PersonaAvatar
            foto={
              expediente.participante?.fotoUrl ?? expediente.participante?.foto
            }
            nombres={expediente.participante?.nombres}
            apellidos={expediente.participante?.apellidos}
            cedula={expediente.participante?.cedula}
            size="lg"
          />

          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            <CampoFicha label="Cédula" mono>
              {expediente.participante?.cedula || '—'}
            </CampoFicha>
            <CampoFicha label="Participante">{participanteNombre}</CampoFicha>
            <CampoFicha label="Programa académico">
              {expediente.programa}
            </CampoFicha>
            <CampoFicha label="Etapa actual" accent={etapaAccent}>
              {etapaTexto}
            </CampoFicha>
          </div>
        </section>

        <section className="space-y-4 border-t border-edge pt-5">
          <h3 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Datos de la Investigación
          </h3>

          <CampoFicha label="Título del trabajo">
            {expediente.titulo}
          </CampoFicha>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <CampoFicha label="Línea de investigación">
              {expediente.lineaInvestigacion}
            </CampoFicha>
            <CampoFicha label="Modalidad metodológica">
              {expediente.modalidadMetodologica || 'Investigación de Campo'}
            </CampoFicha>
            <CampoFicha label="Producto académico">
              {expediente.tipoProducto}
            </CampoFicha>
          </div>
        </section>

        <section className="space-y-4 border-t border-edge pt-5">
          <h3 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Control y Consignación
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <CampoFicha label="Extensión registrada" mono>
              {expediente.proyecto?.paginas ?? 0} de {reglas.maxPaginasProyecto}{' '}
              páginas
            </CampoFicha>
            <CampoFicha label="Ejemplares consignados" mono>
              {expediente.proyecto?.ejemplaresConsignados ?? 0} de{' '}
              {reglas.ejemplaresProyecto} ejemplares anillados
            </CampoFicha>
            <CampoFicha label="Estado de prerrequisitos">
              {expediente.proyecto?.prerrequisitosVerificados
                ? 'Verificados'
                : 'Pendientes'}
            </CampoFicha>
          </div>
        </section>

        <section className="space-y-3 border-t border-edge pt-5">
          <h3 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Cartilla de Tutoría
          </h3>

          <div className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-edge bg-surface p-3.5 sm:flex-row sm:items-center">
            <PersonaAvatar
              foto={tutor?.fotoUrl ?? tutor?.foto}
              nombres={tutor?.nombres}
              apellidos={tutor?.apellidos}
              cedula={tutor?.cedula}
              size="md"
            />
            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-4">
              <CampoFicha label="Tutor asignado">{tutorTexto}</CampoFicha>
              <CampoFicha label="Cédula" mono>
                {tutor?.cedula || '—'}
              </CampoFicha>
              <CampoFicha label="Vinculación">
                {tutor?.procedencia || '—'}
              </CampoFicha>
              <CampoFicha label="Autorización escrita">
                {expediente.proyecto?.autorizacionEscritaTutor
                  ? 'Consignada'
                  : 'Pendiente'}
              </CampoFicha>
            </div>
          </div>

          {(expediente.historialTutores?.length ?? 0) > 0 && (
            <div className="overflow-x-auto rounded-[var(--radius-md)] border border-edge">
              <table className="w-full border-collapse text-left">
                <thead className="border-b border-edge bg-surface-subtle text-xs font-medium tracking-wide text-ink-muted uppercase">
                  <tr>
                    <th className="px-3 py-2">Tutor anterior</th>
                    <th className="px-3 py-2">Período</th>
                    <th className="px-3 py-2">Motivo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-edge text-sm text-ink">
                  {expediente.historialTutores.map((item, idx) => (
                    <tr key={`${item.personalId}-${idx}`}>
                      <td className="px-3 py-2 font-medium">
                        {item.gradoAcademico
                          ? `${item.gradoAcademico} · ${item.nombreCompleto}`
                          : item.nombreCompleto}
                      </td>
                      <td className="px-3 py-2 font-mono whitespace-nowrap tabular-nums">
                        {item.fechaInicio || '—'} — {item.fechaFin || '—'}
                      </td>
                      <td className="px-3 py-2">{item.motivoCambio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <ExpedienteHistorialSection expediente={expediente} />
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
        {onEdit && (
          <Button variant="primary" onClick={() => onEdit(expediente)}>
            Editar Proyecto
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  )
}
