import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { REGLAS_EVALUACION_INVESTIGACION } from '../../constants/investigacionConstants'

export function VeredictoCalificacionesPanel({
  notas,
  errorNotas,
  calculoArt110,
  onNotaChange,
}) {
  return (
    <section className="space-y-2.5 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
          Calificaciones Individuales del Jurado (Escala 0 a 20)
        </h3>
        <span className="text-xs text-ink-muted tabular-nums">
          Nota mínima aprobatoria:{' '}
          {REGLAS_EVALUACION_INVESTIGACION.NOTA_MINIMA_APROBATORIA} puntos
        </span>
      </div>

      <div className="space-y-2">
        {notas.map((ev, index) => (
          <div
            key={`${ev.personalId}-${index}`}
            className="grid grid-cols-1 gap-2 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/30 px-3 py-2 sm:grid-cols-12 sm:items-center"
          >
            <div className="sm:col-span-8">
              <p className="text-sm font-medium text-ink">{ev.nombre}</p>
              <p className="text-xs text-ink-secondary">{ev.rol}</p>
            </div>
            <div className="sm:col-span-4">
              <Input
                type="number"
                min={0}
                max={20}
                step="1"
                aria-label={`Calificación de ${ev.nombre}`}
                value={ev.nota}
                onChange={(e) => onNotaChange(index, e.target.value)}
                placeholder="0 a 20"
                className="h-9 tabular-nums"
              />
            </div>
          </div>
        ))}
      </div>
      <FieldError message={errorNotas} />

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] border border-edge-strong bg-surface-subtle px-3.5 py-2.5 text-xs">
        <div>
          <span className="text-ink-secondary">
            Calificación definitiva (Artículo 110):{' '}
          </span>
          <strong className="text-sm text-ink tabular-nums">
            {calculoArt110.notaDefinitiva !== null
              ? `${calculoArt110.notaDefinitiva} — ${calculoArt110.notaEnLetras}`
              : 'Pendiente por completar'}
          </strong>
          {calculoArt110.promedioExacto !== null && (
            <span className="ml-2 text-ink-muted tabular-nums">
              (Promedio exacto: {calculoArt110.promedioExacto.toFixed(2)})
            </span>
          )}
        </div>
        {calculoArt110.notaDefinitiva !== null && (
          <span className="font-semibold text-ink">
            Veredicto: {calculoArt110.aprobado ? 'Aprobado' : 'No Aprobado'}
          </span>
        )}
      </div>
    </section>
  )
}

export function VeredictoCierreFields({
  aprobado,
  notaCalculada,
  menciones,
  onToggleMencion,
  fechaLimiteTomo,
  tomoConsignado,
  onTomoChange,
  cdConsignado,
  onCdChange,
  copiasEntregadas,
  onCopiasChange,
  copiasActa,
  nuevaEntregaTresMeses,
  onNuevaEntregaChange,
}) {
  if (aprobado) {
    return (
      <div className="space-y-3 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/35 p-3.5">
        <div>
          <p className="text-xs font-semibold text-ink">
            Menciones Unánimes Opcionales
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            {REGLAS_EVALUACION_INVESTIGACION.MENCIONES_OPCIONALES.map(
              (mencion) => (
                <label
                  key={mencion}
                  className="flex cursor-pointer items-center gap-2 text-xs text-ink"
                >
                  <input
                    type="checkbox"
                    checked={menciones.includes(mencion)}
                    onChange={() => onToggleMencion(mencion)}
                    className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
                  />
                  <span>{mencion}</span>
                </label>
              ),
            )}
          </div>
        </div>

        <div className="space-y-2 border-t border-edge pt-2.5 text-xs">
          <p className="text-ink-secondary tabular-nums">
            Plazo reglamentario de 10 días para entrega del tomo corregido:{' '}
            <strong className="text-ink">{fechaLimiteTomo}</strong>
          </p>
          <label className="flex cursor-pointer items-center gap-2 text-ink">
            <input
              type="checkbox"
              checked={tomoConsignado}
              onChange={(e) => onTomoChange(e.target.checked)}
              className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
            />
            <span>Tomo final corregido y empastado consignado</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-ink">
            <input
              type="checkbox"
              checked={cdConsignado}
              onChange={(e) => onCdChange(e.target.checked)}
              className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
            />
            <span>Consignación digital en biblioteca (archivo en disco compacto)</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-ink">
            <input
              type="checkbox"
              checked={copiasEntregadas}
              onChange={(e) => onCopiasChange(e.target.checked)}
              className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
            />
            <span>Entrega de {copiasActa} copias reglamentarias del acta</span>
          </label>
        </div>
      </div>
    )
  }

  if (notaCalculada === null) return null

  return (
    <label className="flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/35 p-3 text-xs text-ink">
      <input
        type="checkbox"
        checked={nuevaEntregaTresMeses}
        onChange={(e) => onNuevaEntregaChange(e.target.checked)}
        className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-brand"
      />
      <span>
        Aplica nueva entrega en máximo 3 meses por observaciones de entrevista privada
      </span>
    </label>
  )
}
