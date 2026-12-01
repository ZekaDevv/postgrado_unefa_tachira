import { createPortal } from 'react-dom'
import { getApellidosYNombres } from '../../../../utils/personFormatters'
import { formatVeredictoFormal } from '../../hooks/useDefensasVeredictosView'
import { numeroALetrasCalificacion } from '../../utils/investigacionSelectors'

function findCedulaMiembro(expediente, calificacion) {
  if (calificacion.cedula) return calificacion.cedula
  if (expediente.tutor?.personalId === calificacion.personalId) {
    return expediente.tutor.cedula
  }
  const match = [
    ...(expediente.jurado?.principales ?? []),
    ...(expediente.jurado?.suplentes ?? []),
  ].find((m) => m.personalId === calificacion.personalId)
  return match?.cedula || 'Por verificar'
}

export function ActaDefensaPrintSheet({ expediente }) {
  if (typeof document === 'undefined' || !expediente?.veredicto) return null

  const veredicto = expediente.veredicto
  const formato = formatVeredictoFormal(veredicto)
  const participanteNombre = getApellidosYNombres(expediente.participante)
  const calificaciones = veredicto.calificaciones ?? []

  return createPortal(
    <div id="unefa-print-portal" aria-hidden="true">
      <style media="print">{`@page { size: letter portrait; margin: 0; }`}</style>
      <div className="mx-auto min-h-[279mm] w-full max-w-[216mm] bg-white p-[18mm] font-sans text-[11pt] leading-relaxed text-black">
        <header className="border-b-2 border-black pb-3 text-center">
          <p className="text-[10pt] font-semibold tracking-wide uppercase">
            República Bolivariana de Venezuela
          </p>
          <p className="text-[10pt] font-semibold uppercase">
            Universidad Nacional Experimental Politécnica de la Fuerza Armada Nacional Bolivariana
          </p>
          <p className="text-[10pt] font-medium uppercase">
            Coordinación de Investigación y Postgrado — Núcleo Táchira
          </p>
          <h1 className="mt-2 font-serif text-[14pt] font-bold uppercase">
            Acta de Evaluación de {expediente.tipoProducto}
          </h1>
          <p className="mt-0.5 font-mono text-[9.5pt]">
            Acta Número: {veredicto.numeroActa || 'Sin número'} · Expediente:{' '}
            {expediente.codigo}
          </p>
        </header>

        <section className="mt-5 space-y-2 text-[10.5pt]">
          <p>
            En la ciudad de San Cristóbal, estado Táchira, el día{' '}
            <strong className="tabular-nums">
              {veredicto.fechaVeredicto || expediente.defensa?.fecha || '—'}
            </strong>
            {expediente.defensa?.hora ? (
              <>
                {' '}
                a las{' '}
                <strong className="tabular-nums">
                  {expediente.defensa.hora}
                </strong>
              </>
            ) : null}
            , en{' '}
            <strong>
              {expediente.defensa?.lugar ||
                'las instalaciones de Postgrado UNEFA Núcleo Táchira'}
            </strong>
            , se constituyó el Jurado Evaluador designado para presenciar y
            calificar la exposición oral y defensa pública del{' '}
            <strong>{expediente.tipoProducto}</strong> titulado:
          </p>

          <blockquote className="border-l-2 border-black pl-3 font-serif text-[11pt] font-semibold italic">
            “{expediente.titulo}”
          </blockquote>

          <div className="grid grid-cols-2 gap-x-6 gap-y-1 pt-2 text-[10pt]">
            <p>
              <strong>Participante:</strong> {participanteNombre}
            </p>
            <p className="tabular-nums">
              <strong>Cédula de Identidad:</strong>{' '}
              {expediente.participante?.cedula || '—'}
            </p>
            <p className="col-span-2">
              <strong>Programa Académico:</strong> {expediente.programa}
            </p>
            <p className="col-span-2">
              <strong>Línea de Investigación:</strong>{' '}
              {expediente.lineaInvestigacion}
            </p>
          </div>
        </section>

        <section className="mt-5">
          <h2 className="mb-2 text-[10pt] font-bold tracking-wider uppercase">
            Calificaciones Individuales del Jurado Evaluador
          </h2>
          <table className="w-full border-collapse border border-black text-[10pt]">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-black px-2.5 py-1.5 text-left">
                  Miembro del Jurado
                </th>
                <th className="border border-black px-2.5 py-1.5 text-left">
                  Cédula
                </th>
                <th className="border border-black px-2.5 py-1.5 text-left">
                  Carácter / Rol
                </th>
                <th className="border border-black px-2.5 py-1.5 text-right">
                  Calificación
                </th>
              </tr>
            </thead>
            <tbody>
              {calificaciones.map((cal, idx) => (
                <tr key={`${cal.personalId}-${idx}`}>
                  <td className="border border-black px-2.5 py-1.5">
                    {cal.nombre}
                  </td>
                  <td className="border border-black px-2.5 py-1.5 font-mono tabular-nums">
                    {findCedulaMiembro(expediente, cal)}
                  </td>
                  <td className="border border-black px-2.5 py-1.5">
                    {cal.rol}
                  </td>
                  <td className="border border-black px-2.5 py-1.5 text-right font-semibold tabular-nums">
                    {cal.nota} ({numeroALetrasCalificacion(cal.nota)})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-4 space-y-1.5 border border-black p-3 text-[10.5pt]">
          <p className="tabular-nums">
            <strong>Calificación Definitiva (Artículo 110):</strong>{' '}
            {formato.calificacionTexto}
            {veredicto.notaFinal !== null && veredicto.notaFinal !== undefined
              ? ` (Promedio exacto: ${Number(veredicto.notaFinal).toFixed(2)})`
              : ''}
          </p>
          <p>
            <strong>Veredicto:</strong> {formato.veredictoTexto}
          </p>
          {veredicto.observaciones && (
            <p className="text-[9.5pt]">
              <strong>Observaciones del Acta:</strong> {veredicto.observaciones}
            </p>
          )}
          <p className="text-[9.5pt] tabular-nums">
            <strong>Copias emitidas del acta:</strong>{' '}
            {veredicto.copiasActaEmitidas} ejemplares reglamentarios.
          </p>
        </section>

        <section className="mt-10 grid grid-cols-2 gap-x-10 gap-y-10 text-center text-[9.5pt]">
          {calificaciones.map((cal, idx) => (
            <div key={`firma-${cal.personalId}-${idx}`} className="pt-4">
              <div className="mx-auto w-56 border-t border-black pt-1.5">
                <p className="font-semibold">{cal.nombre}</p>
                <p className="font-mono text-[9pt] tabular-nums">
                  {findCedulaMiembro(expediente, cal)}
                </p>
                <p className="text-[9pt]">{cal.rol}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>,
    document.body,
  )
}
