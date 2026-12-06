import { cn } from '../../../../utils/cn'
import { getNombreCompleto } from '../../../../utils/personFormatters'
import { numeroALetrasCalificacion } from '../../utils/investigacionSelectors'
import { ExpedienteFotoSlot } from './ExpedienteFotoSlot'

function CampoDato({ label, children, mono = false }) {
  return (
    <div>
      <p className="text-xs font-medium tracking-wide text-ink-muted uppercase">
        {label}
      </p>
      <p
        className={cn(
          'mt-0.5 text-sm font-medium text-ink',
          mono && 'font-mono tabular-nums',
        )}
      >
        {children}
      </p>
    </div>
  )
}

function buildJuradoRows(expediente) {
  const rows = []
  const principales = (expediente.jurado?.principales ?? []).filter(
    (m) => !m.inhibido,
  )
  const suplentes = (expediente.jurado?.suplentes ?? []).filter(
    (m) => !m.inhibido,
  )

  const presIdx = principales.findIndex((m) => m.rolJurado === 'Presidente')
  const idxPres = presIdx >= 0 ? presIdx : 0
  const presidente = principales[idxPres]
  const otrosPrincipales = principales.filter((_, idx) => idx !== idxPres)

  if (presidente) {
    rows.push({ ...presidente, rolLabel: 'Presidente' })
  }
  if (expediente.tutor) {
    rows.push({ ...expediente.tutor, rolLabel: 'Tutor' })
  }
  for (const m of otrosPrincipales) {
    rows.push({ ...m, rolLabel: 'Miembro Principal' })
  }
  for (const s of suplentes) {
    rows.push({ ...s, rolLabel: 'Suplente' })
  }
  return rows
}

function formatCalificacionVeredicto(veredicto) {
  const nota =
    veredicto.notaDefinitiva ??
    (veredicto.notaFinal !== null && veredicto.notaFinal !== undefined
      ? Math.round(Number(veredicto.notaFinal))
      : null)
  const letras =
    veredicto.notaEnLetras ||
    (nota !== null ? numeroALetrasCalificacion(nota) : '')
  const calificacion = nota !== null ? `${nota} — ${letras}` : '—'

  let veredictoTexto = veredicto.resultado || '—'
  if (veredicto.menciones?.length > 0) {
    veredictoTexto = `Aprobado con mención ${veredicto.menciones.join(' y ')}`
  }
  return { calificacion, veredictoTexto }
}

function formatTomoEntrega(expediente) {
  if (expediente.estado === 'Cerrado / Consignado' || expediente.proyecto?.tomoFinalConsignado) {
    return 'Consignado'
  }
  if (expediente.estado === 'No Aprobado') {
    return 'No aplica'
  }
  return expediente.plazos?.fechaLimiteTomoCorregido
    ? `Vence ${expediente.plazos.fechaLimiteTomoCorregido}`
    : 'Pendiente'
}

export function ExpedienteHistorialSection({ expediente }) {
  const juradoRows = buildJuradoRows(expediente)
  const tieneJuradoDesignado = (expediente.jurado?.principales?.length ?? 0) > 0
  const entrevista = expediente.entrevistaPrivada
  const veredicto = expediente.veredicto
  const evaluacion = veredicto ? formatCalificacionVeredicto(veredicto) : null

  return (
    <>
      {tieneJuradoDesignado && (
        <section className="space-y-3 border-t border-edge pt-5">
          <h3 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Cartilla de Jurado Evaluador
          </h3>

          <div className="divide-y divide-edge rounded-[var(--radius-md)] border border-edge bg-surface">
            {juradoRows.map((miembro, idx) => (
              <div
                key={`${miembro.personalId || miembro.cedula}-${idx}`}
                className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center"
              >
                <ExpedienteFotoSlot
                  foto={miembro.fotoUrl ?? miembro.foto}
                  nombres={miembro.nombres}
                  apellidos={miembro.apellidos}
                  size="sm"
                />
                <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-4">
                  <CampoDato label="Rol">{miembro.rolLabel}</CampoDato>
                  <CampoDato label="Miembro">
                    {getNombreCompleto(miembro)}
                  </CampoDato>
                  <CampoDato label="Cédula" mono>
                    {miembro.cedula || '—'}
                  </CampoDato>
                  <CampoDato label="Condición">
                    {miembro.procedencia || 'Interno'}
                  </CampoDato>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(entrevista || veredicto) && (
        <section className="space-y-4 border-t border-edge pt-5">
          <h3 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Entrevista Privada, Defensa y Veredicto
          </h3>

          {entrevista && (
            <div className="grid grid-cols-1 gap-4 rounded-[var(--radius-md)] border border-edge bg-surface p-3.5 sm:grid-cols-2">
              <CampoDato label="Observaciones estructurales">
                {entrevista.observacionesEstructurales ||
                  entrevista.observaciones ||
                  'Sin observaciones registradas'}
              </CampoDato>
              <CampoDato label="Observaciones no estructurales">
                {entrevista.observacionesNoEstructurales ||
                  'Sin observaciones registradas'}
              </CampoDato>
            </div>
          )}

          {evaluacion && (
            <div className="grid grid-cols-1 gap-4 rounded-[var(--radius-md)] border border-edge bg-surface p-3.5 sm:grid-cols-4">
              <CampoDato label="Fecha de defensa" mono>
                {veredicto.fechaVeredicto || expediente.defensa?.fecha || '—'}
              </CampoDato>
              <CampoDato label="Calificación definitiva">
                {evaluacion.calificacion}
              </CampoDato>
              <CampoDato label="Veredicto">
                {evaluacion.veredictoTexto}
              </CampoDato>
              <CampoDato label="Entrega de tomo corregido (10 días)">
                {formatTomoEntrega(expediente)}
              </CampoDato>
            </div>
          )}
        </section>
      )}
    </>
  )
}
