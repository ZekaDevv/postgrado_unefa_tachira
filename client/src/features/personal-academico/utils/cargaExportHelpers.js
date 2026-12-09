import {
  getTodayIsoDate,
  triggerBlobDownload,
} from '../../../utils/fileDownload'
import { getApellidosYNombres } from './personalAcademicoSelectors'

export function exportCargaAsTxt(rows) {
  const lineas = rows.map((row, index) => {
    const { person, totalTutorias, totalJurados } = row
    const unidadesText =
      person.unidadesCurriculares.length > 0
        ? person.unidadesCurriculares
            .map((u) => (u.codigo ? `${u.codigo} ${u.nombre}` : u.nombre))
            .join(', ')
        : 'Sin unidades asignadas'

    return `${index + 1}. ${person.cedula} | ${person.gradoAcademico} · ${getApellidosYNombres(person)} | Unidades: ${unidadesText} | Tutorías Activas: ${totalTutorias} | Jurados Asignados: ${totalJurados}`
  })

  const contenido = lineas.join('\r\n')
  const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' })
  triggerBlobDownload(blob, `carga_academica_${getTodayIsoDate()}.txt`)
}
