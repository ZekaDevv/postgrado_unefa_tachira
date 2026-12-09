import { getFormattedLongDate } from '../../../../utils/fileDownload'
import {
  ADMISION_EXPORT_COLUMNS,
  extractAdmisionColumnValue,
} from '../../utils/participantesExportConfigs'

export function AdmisionPrintableSheet({
  registros,
  columnas,
  programaLabel = '',
}) {
  const fechaEmision = getFormattedLongDate()
  const activeCols = ADMISION_EXPORT_COLUMNS.filter((col) => columnas[col.id])

  return (
    <div
      id="unefa-print-portal"
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
    >
      <header className="mb-4 text-center">
        <p className="text-[9.5pt] font-bold tracking-wider text-black uppercase">
          Universidad Nacional Experimental Politécnica de la Fuerza Armada
          Nacional Bolivariana
        </p>
        <p className="text-[8.5pt] font-semibold text-black uppercase">
          UNEFA — Núcleo Táchira · Coordinación de Investigación y Postgrado
        </p>
        <h1 className="mt-2 text-[10.5pt] font-bold tracking-wide text-black underline uppercase">
          Listado de Admisión e Ingreso
        </h1>
        {programaLabel && (
          <p className="mt-1 text-[8.5pt] font-semibold text-black">
            Programa: {programaLabel}
          </p>
        )}
        <div className="mt-1.5 flex items-center justify-between text-[7.5pt] text-black">
          <span>Fecha de emisión: {fechaEmision}</span>
          <span>Total de registros: {registros.length}</span>
        </div>
      </header>

      <table className="w-full table-auto border-collapse border border-black text-[7.5pt] leading-snug text-black">
        <thead>
          <tr className="border-b border-black bg-gray-100 text-left">
            <th className="border border-black px-1.5 py-1 text-center font-bold uppercase">
              N°
            </th>
            {activeCols.map((col) => (
              <th
                key={col.id}
                className="border border-black px-1.5 py-1 font-bold uppercase"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {registros.map((item, index) => (
            <tr
              key={item.id}
              className="border-b border-black"
              style={{ pageBreakInside: 'avoid' }}
            >
              <td className="border border-black px-1.5 py-1 text-center font-mono">
                {index + 1}
              </td>
              {activeCols.map((col) => {
                const raw = extractAdmisionColumnValue(item, col.id)
                const text =
                  raw === '' || raw === null || raw === undefined
                    ? 'Pendiente'
                    : col.id === 'baremo'
                      ? `${raw} pts`
                      : String(raw)
                const isMono =
                  col.id === 'expediente' ||
                  col.id === 'cedula' ||
                  col.id === 'cohorte' ||
                  col.id === 'recaudos' ||
                  col.id === 'baremo' ||
                  col.id === 'entrevista'

                return (
                  <td
                    key={col.id}
                    className={`border border-black px-1.5 py-1 align-top break-words ${
                      isMono ? 'font-mono whitespace-nowrap' : ''
                    }`}
                  >
                    {text}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <footer
        className="mt-10 text-center"
        style={{ pageBreakInside: 'avoid' }}
      >
        <div className="flex justify-around px-8">
          <div className="flex flex-col items-center">
            <div className="mb-1 h-10 w-56 border-b border-black" />
            <p className="text-[8pt] font-bold text-black uppercase">
              Coordinación de Postgrado
            </p>
            <p className="text-[7pt] text-black">Firma y Sello</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
