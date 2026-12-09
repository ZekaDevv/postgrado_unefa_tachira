import { createPortal } from 'react-dom'
import { getFormattedLongDate } from '../../../../utils/fileDownload'
import { getApellidosYNombres } from '../../utils/personalAcademicoSelectors'

export function CargaPrintableSheet({ rows }) {
  if (typeof document === 'undefined') return null

  const fechaEmision = getFormattedLongDate()

  return createPortal(
    <div
      id="unefa-print-portal"
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
    >
      <header className="mb-4 text-center">
        <p className="text-[10pt] font-bold tracking-wider text-black uppercase">
          Universidad Nacional Experimental Politécnica de la Fuerza Armada
          Nacional Bolivariana
        </p>
        <p className="text-[9pt] font-semibold text-black uppercase">
          UNEFA — Núcleo Táchira · Coordinación de Investigación y Postgrado
        </p>
        <h1 className="mt-2 text-[11pt] font-bold tracking-wide text-black underline uppercase">
          Reporte de Carga Académica
        </h1>
        <div className="mt-1 flex items-center justify-between text-[8pt] text-black">
          <span>Fecha de emisión: {fechaEmision}</span>
          <span>Total de docentes: {rows.length}</span>
        </div>
      </header>

      <table className="w-full border-collapse border border-black text-[8pt] text-black">
        <thead>
          <tr className="border-b border-black bg-gray-100 text-left">
            <th className="border border-black px-2 py-1 text-center font-bold uppercase">
              N°
            </th>
            <th className="border border-black px-2 py-1 font-bold whitespace-nowrap uppercase">
              Cédula
            </th>
            <th className="border border-black px-2 py-1 font-bold uppercase">
              Docente
            </th>
            <th className="border border-black px-2 py-1 font-bold uppercase">
              Unidades Curriculares y Seminarios
            </th>
            <th className="border border-black px-2 py-1 text-center font-bold whitespace-nowrap uppercase">
              Tutorías Activas
            </th>
            <th className="border border-black px-2 py-1 text-center font-bold whitespace-nowrap uppercase">
              Jurados Asignados
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const { person, totalTutorias, totalJurados } = row
            const unidades =
              person.unidadesCurriculares.length > 0
                ? person.unidadesCurriculares
                    .map((u) =>
                      u.codigo ? `${u.codigo} — ${u.nombre}` : u.nombre,
                    )
                    .join('; ')
                : 'Sin asignación'

            return (
              <tr
                key={person.id}
                className="border-b border-black"
                style={{ pageBreakInside: 'avoid' }}
              >
                <td className="border border-black px-1.5 py-1 text-center font-mono">
                  {index + 1}
                </td>
                <td className="border border-black px-2 py-1 font-mono whitespace-nowrap">
                  {person.cedula}
                </td>
                <td className="border border-black px-2 py-1">
                  <span className="font-medium">
                    {getApellidosYNombres(person)}
                  </span>
                  <span className="block text-[7.5pt]">
                    {person.gradoAcademico}
                  </span>
                </td>
                <td className="border border-black px-2 py-1 text-[7.5pt]">
                  {unidades}
                </td>
                <td className="border border-black px-2 py-1 text-center font-mono">
                  {totalTutorias}
                </td>
                <td className="border border-black px-2 py-1 text-center font-mono">
                  {totalJurados}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <footer
        className="mt-12 text-center"
        style={{ pageBreakInside: 'avoid' }}
      >
        <div className="flex justify-around px-8">
          <div className="flex flex-col items-center">
            <div className="mb-1 h-10 w-56 border-b border-black" />
            <p className="text-[8pt] font-bold text-black uppercase">
              Coordinación de Investigación y Postgrado
            </p>
            <p className="text-[7pt] text-black">Firma y Sello</p>
          </div>
        </div>
      </footer>
    </div>,
    document.body,
  )
}
