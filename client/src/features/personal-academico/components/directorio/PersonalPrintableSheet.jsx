import { getFormattedLongDate } from '../../../../utils/fileDownload'
import {
  formatRolesList,
  formatVinculacion,
  getApellidosYNombres,
} from '../../utils/personalAcademicoSelectors'

export function PersonalPrintableSheet({ registros, columnas }) {
  const fechaEmision = getFormattedLongDate()

  return (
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
          UNEFA — Núcleo Táchira
        </p>
        <h1 className="mt-2 text-[11pt] font-bold tracking-wide text-black underline uppercase">
          Listado
        </h1>
        <div className="mt-1 flex items-center justify-between text-[8pt] text-black">
          <span>Fecha de emisión: {fechaEmision}</span>
        </div>
      </header>

      <table className="w-full border-collapse border border-black text-[8pt] text-black">
        <thead>
          <tr className="border-b border-black bg-gray-100 text-left">
            <th className="border border-black px-2 py-1 text-center font-bold uppercase">
              N°
            </th>
            {columnas.cedula && (
              <th className="border border-black px-2 py-1 font-bold whitespace-nowrap uppercase">
                Cédula
              </th>
            )}
            {columnas.nombre && (
              <th className="border border-black px-2 py-1 font-bold whitespace-nowrap uppercase">
                Apellidos y Nombres
              </th>
            )}
            {columnas.gradoAcademico && (
              <th className="border border-black px-2 py-1 font-bold whitespace-nowrap uppercase">
                Grado
              </th>
            )}
            {columnas.tituloProfesional && (
              <th className="border border-black px-2 py-1 font-bold uppercase">
                Título Profesional
              </th>
            )}
            {columnas.vinculacion && (
              <th className="border border-black px-2 py-1 font-bold whitespace-nowrap uppercase">
                Vinculación
              </th>
            )}
            {columnas.roles && (
              <th className="border border-black px-2 py-1 font-bold uppercase">
                Roles
              </th>
            )}
            {columnas.programas && (
              <th className="border border-black px-2 py-1 font-bold uppercase">
                Programas
              </th>
            )}
            {columnas.contacto && (
              <th className="border border-black px-2 py-1 font-bold uppercase">
                Contacto
              </th>
            )}
            {columnas.tutoriasActivas && (
              <th className="border border-black px-2 py-1 text-center font-bold whitespace-nowrap uppercase">
                Tutorías
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {registros.map((person, index) => (
            <tr
              key={person.id}
              className="border-b border-black"
              style={{ pageBreakInside: 'avoid' }}
            >
              <td className="border border-black px-1.5 py-1 text-center font-mono">
                {index + 1}
              </td>
              {columnas.cedula && (
                <td className="border border-black px-2 py-1 font-mono whitespace-nowrap">
                  {person.cedula}
                </td>
              )}
              {columnas.nombre && (
                <td className="border border-black px-2 py-1 font-medium whitespace-nowrap">
                  {getApellidosYNombres(person)}
                </td>
              )}
              {columnas.gradoAcademico && (
                <td className="border border-black px-2 py-1 whitespace-nowrap">
                  {person.gradoAcademico}
                </td>
              )}
              {columnas.tituloProfesional && (
                <td className="border border-black px-2 py-1 text-[7.5pt]">
                  {person.tituloProfesional || '—'}
                </td>
              )}
              {columnas.vinculacion && (
                <td className="border border-black px-2 py-1 text-[7.5pt] whitespace-nowrap">
                  {formatVinculacion(person)}
                </td>
              )}
              {columnas.roles && (
                <td className="border border-black px-2 py-1 text-[7.5pt]">
                  {formatRolesList(person.roles)}
                </td>
              )}
              {columnas.programas && (
                <td className="border border-black px-2 py-1 text-[7.5pt]">
                  {person.programas.join(', ')}
                </td>
              )}
              {columnas.contacto && (
                <td className="border border-black px-2 py-1 text-[7.5pt]">
                  {person.telefono || '—'} / {person.correo || '—'}
                </td>
              )}
              {columnas.tutoriasActivas && (
                <td className="border border-black px-2 py-1 text-center font-mono">
                  {person.tutoriasActivas}
                </td>
              )}
            </tr>
          ))}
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
              Autoridad
            </p>
            <p className="text-[7pt] text-black">Firma y Sello</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
