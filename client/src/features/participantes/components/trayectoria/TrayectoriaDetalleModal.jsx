import { useId, useRef } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  GraduationCap,
  Languages,
  Mail,
  Pencil,
  Phone,
} from 'lucide-react'
import { useNavigate } from 'react-router'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { ProgressBar } from '../../../../components/ui/ProgressBar'
import { cn } from '../../../../utils/cn'
import { REGLAS_NORMATIVAS } from '../../constants/participantesConstants'
import {
  formatReconocidasLabel,
  getAlertasParticipante,
  getPermanenciaResumen,
  getProgramaConfig,
} from '../../utils/participantesSelectors'
import {
  CondicionBadge,
  IdiomaBadge,
  PermanenciaBadge,
} from '../shared/ParticipanteBadges'
import { ParticipanteModalHeader } from '../shared/ParticipanteModalHeader'
import { TrayectoriaAsignaturasTable } from './TrayectoriaAsignaturasTable'

export function TrayectoriaDetalleModal({ participante, onClose, onEdit }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const navigate = useNavigate()
  const isOpen = Boolean(participante)

  if (!participante) return null

  const programaCfg = getProgramaConfig(participante.programa)
  const permanencia = getPermanenciaResumen(participante)
  const alertas = getAlertasParticipante(participante)
  const { trayectoria } = participante

  const ucAprobadas = trayectoria.unidadesCreditoAprobadas
  const ucMinimas = programaCfg.ucMinimas
  const progresoPct = Math.min(100, Math.round((ucAprobadas / ucMinimas) * 100))
  const indiceBajoMinimo =
    trayectoria.indiceAcademico > 0 &&
    trayectoria.indiceAcademico < REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA

  const reconocidasTexto = formatReconocidasLabel(
    trayectoria.unidadesCreditoReconocidas,
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="3xl"
    >
      <ParticipanteModalHeader
        titleId={titleId}
        closeButtonRef={closeButtonRef}
        onClose={onClose}
        closeAriaLabel="Cerrar ficha de trayectoria"
        participante={participante}
        metaLine={`${participante.cedula} · ${participante.expediente}`}
        programLine={`${participante.programa} · Cohorte ${participante.cohorte}${participante.terminoActual ? ` · Término ${participante.terminoActual}` : ''}`}
        badges={<CondicionBadge condicion={participante.condicionAcademica} />}
      />

      <Modal.Body className="space-y-5">
        {alertas.length > 0 && (
          <button
            type="button"
            onClick={() => {
              onClose()
              navigate(
                `/panel-control/alertas-consultas?programa=${encodeURIComponent(participante.programa)}`,
              )
            }}
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-warning-border bg-warning-bg px-4 py-3 text-left transition-colors hover:border-warning"
          >
            <div className="flex items-center gap-2.5 text-sm font-semibold text-warning">
              <AlertTriangle size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>
                Este participante presenta {alertas.length}{' '}
                {alertas.length === 1 ? 'alerta activa' : 'alertas activas'} — Ver en Panel de Control
              </span>
            </div>
            <ArrowUpRight
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 text-warning"
            />
          </button>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">Progreso UC</p>
            <p className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
              {ucAprobadas}{' '}
              <span className="text-sm font-medium text-ink-muted">
                / {ucMinimas}
              </span>
            </p>
            <ProgressBar value={progresoPct} className="mt-2" />
            <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
              {progresoPct}% completado
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">
              Índice Académico
            </p>
            <p
              className={cn(
                'mt-1 text-lg font-bold tracking-tight tabular-nums',
                indiceBajoMinimo ? 'text-danger' : 'text-ink',
              )}
            >
              {trayectoria.indiceAcademico > 0
                ? trayectoria.indiceAcademico.toFixed(2)
                : '—'}
            </p>
            <p className="mt-1.5 text-[11px] text-ink-muted tabular-nums">
              Mínimo permanencia: 14,50
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">Permanencia</p>
            <div className="mt-1">
              <PermanenciaBadge
                estado={permanencia.estado}
                fechaLimite={permanencia.fechaLimite}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-ink-muted tabular-nums">
              Límite: {permanencia.fechaLimite ?? 'Sin ingreso'}
            </p>
            <p className="text-[11px] text-ink-muted tabular-nums">
              Máx. {permanencia.aniosPermitidos} años
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3">
            <p className="text-xs font-medium text-ink-muted">
              Est. Individualizados
            </p>
            <p className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
              {trayectoria.estudiosIndividualizados.aprobados}{' '}
              <span className="text-sm font-medium text-ink-muted">
                / {programaCfg.estudiosIndividualizadosRequeridos}
              </span>
            </p>
            <p className="mt-1.5 text-[11px] text-ink-muted">
              {trayectoria.estudiosIndividualizados.enCurso
                ? 'En curso actualmente'
                : 'Sin estudio activo'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-[var(--radius-lg)] border border-edge p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <Languages size={14} strokeWidth={1.75} className="text-accent" />
              <span>Idioma, Reconocimiento y Contacto</span>
            </h3>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">
                  Idioma ({trayectoria.idiomaInstrumental.idioma})
                </dt>
                <dd>
                  <IdiomaBadge
                    estado={trayectoria.idiomaInstrumental.estado}
                    nota={trayectoria.idiomaInstrumental.nota}
                  />
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">UC Reconocidas</dt>
                <dd className="font-medium text-ink tabular-nums">
                  {reconocidasTexto}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">UC Acreditadas (Baremo)</dt>
                <dd className="font-medium text-ink tabular-nums">
                  {trayectoria.unidadesCreditoAcreditadas} /{' '}
                  {programaCfg.maxAcreditacionUC} máx.
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-edge/70 pt-2">
                <dt className="inline-flex items-center gap-1.5 text-ink-muted">
                  <Phone size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Teléfono</span>
                </dt>
                <dd className="font-mono text-xs text-ink tabular-nums">
                  {participante.telefono || '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-ink-muted">
                  <Mail size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Correo</span>
                </dt>
                <dd className="truncate text-xs text-ink">
                  {participante.correo || '—'}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-[var(--radius-lg)] border border-edge p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <GraduationCap
                size={14}
                strokeWidth={1.75}
                className="text-accent"
              />
              <span>Estado de Investigación</span>
            </h3>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Etapa actual</dt>
                <dd className="font-medium text-ink">
                  {trayectoria.investigacion.etapa}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Tutor asignado</dt>
                <dd className="font-medium text-ink">
                  {trayectoria.investigacion.tutorNombre || 'Sin asignar'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">
                  Línea de investigación
                </dt>
                <dd className="mt-0.5 text-xs font-medium text-ink-secondary">
                  {trayectoria.investigacion.lineaInvestigacion || '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">
                  Título de trabajo / tesis
                </dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-ink">
                  {trayectoria.investigacion.tituloTrabajo ||
                    'Aún no registrado en Comité Académico.'}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <TrayectoriaAsignaturasTable
          asignaturas={trayectoria.asignaturasCursadas}
          fechaIngreso={participante.fechaIngreso}
        />
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" size="md" onClick={onClose}>
          Cerrar
        </Button>
        <Button
          variant="primary"
          size="md"
          onClick={() => onEdit(participante)}
        >
          <Pencil size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Actualizar Trayectoria</span>
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
