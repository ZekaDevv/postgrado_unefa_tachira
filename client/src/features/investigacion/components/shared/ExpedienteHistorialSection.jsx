import { History } from 'lucide-react'

function buildHitosTimeline(expediente) {
  const hitos = []
  if (expediente.fechaRegistro) {
    hitos.push({
      fecha: expediente.fechaRegistro,
      titulo: 'Registro de propuesta de investigación',
      detalle: `Línea: ${expediente.lineaInvestigacion}`,
    })
  }
  if (expediente.fechaAprobacionTema) {
    hitos.push({
      fecha: expediente.fechaAprobacionTema,
      titulo: 'Tema aprobado por Comité Académico',
      detalle: expediente.actaComiteTema
        ? `Acta ${expediente.actaComiteTema}`
        : 'Aval registrado',
    })
  }
  for (const cambio of expediente.historialTutores ?? []) {
    hitos.push({
      fecha: cambio.fechaFin || cambio.fechaSolicitud,
      titulo: `Sustitución de tutor (${cambio.nombreCompleto})`,
      detalle: cambio.aprobacionConsejoNucleo
        ? `${cambio.motivoCambio} · Res. ${cambio.aprobacionConsejoNucleo}`
        : cambio.motivoCambio,
    })
  }
  if (expediente.proyecto?.fechaConsignacionProyecto) {
    hitos.push({
      fecha: expediente.proyecto.fechaConsignacionProyecto,
      titulo: 'Proyecto consignado formalmente',
      detalle: `${expediente.proyecto.ejemplaresConsignados} ejemplares anillados · ${expediente.proyecto.paginas} páginas`,
    })
  }
  if (expediente.jurado?.fechaDesignacion) {
    hitos.push({
      fecha: expediente.jurado.fechaDesignacion,
      titulo: 'Jurado evaluador designado',
      detalle: expediente.jurado.actaDesignacion
        ? `Resolución ${expediente.jurado.actaDesignacion}`
        : 'Designación registrada',
    })
  }
  if (expediente.entrevistaPrivada?.fecha) {
    hitos.push({
      fecha: expediente.entrevistaPrivada.fecha,
      titulo: `Entrevista privada (${expediente.entrevistaPrivada.resultado})`,
      detalle: expediente.entrevistaPrivada.numeroActa || 'Acta registrada',
    })
  }
  if (expediente.defensa?.fecha) {
    hitos.push({
      fecha: expediente.defensa.fecha,
      titulo: expediente.defensa.suspendida
        ? 'Defensa suspendida / reprogramada'
        : 'Acto de defensa pública',
      detalle: expediente.defensa.lugar || expediente.defensa.modalidad,
    })
  }
  return hitos
}

export function ExpedienteHistorialSection({ expediente }) {
  const hitos = buildHitosTimeline(expediente)

  return (
    <>
      {(expediente.historialTutores?.length ?? 0) > 0 && (
        <section className="rounded-[var(--radius-lg)] border border-edge bg-surface p-4">
          <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            <History size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Historial de Cambios de Tutor</span>
          </h3>
          <ul className="mt-2.5 space-y-2">
            {expediente.historialTutores.map((item, index) => (
              <li
                key={`${item.personalId}-${index}`}
                className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3 py-2 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-ink">
                    {item.nombreCompleto} ({item.gradoAcademico})
                  </span>
                  <span className="font-mono text-ink-muted tabular-nums">
                    {item.fechaInicio || '—'} → {item.fechaFin || '—'}
                  </span>
                </div>
                <p className="mt-1 text-ink-secondary">{item.motivoCambio}</p>
                {(item.avalComite || item.aprobacionConsejoNucleo) && (
                  <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                    {item.avalComite ? `Comité: ${item.avalComite}` : ''}
                    {item.avalComite && item.aprobacionConsejoNucleo
                      ? ' · '
                      : ''}
                    {item.aprobacionConsejoNucleo
                      ? `Consejo de Núcleo: ${item.aprobacionConsejoNucleo}`
                      : ''}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <section className="rounded-[var(--radius-lg)] border border-edge bg-surface p-4">
          <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Informes Semestrales ({expediente.informesSemestrales?.length ?? 0})
          </h3>
          {!expediente.informesSemestrales?.length ? (
            <p className="mt-2 text-xs text-ink-muted">
              Sin informes semestrales registrados aún.
            </p>
          ) : (
            <ul className="mt-2.5 space-y-2">
              {expediente.informesSemestrales.map((inf) => (
                <li
                  key={inf.id}
                  className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 px-3 py-2 text-xs"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted tabular-nums">
                    <span className="font-semibold text-ink">
                      Período {inf.periodo}
                    </span>
                    <span>{inf.fecha || '—'}</span>
                  </div>
                  <p className="mt-1 text-ink-secondary">{inf.observaciones}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-[var(--radius-lg)] border border-edge bg-surface p-4">
          <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
            Línea de Tiempo de Hitos
          </h3>
          <ol className="mt-2.5 space-y-2.5 border-l border-edge-strong pl-3">
            {hitos.map((hito, idx) => (
              <li key={`${hito.titulo}-${idx}`} className="text-xs">
                <p className="font-mono text-[11px] text-ink-muted tabular-nums">
                  {hito.fecha}
                </p>
                <p className="font-medium text-ink">{hito.titulo}</p>
                {hito.detalle && (
                  <p className="text-ink-secondary">{hito.detalle}</p>
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  )
}
