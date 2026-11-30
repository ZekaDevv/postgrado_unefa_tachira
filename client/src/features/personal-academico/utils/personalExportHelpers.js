import {
  getTodayIsoDate,
  triggerBlobDownload,
} from '../../../utils/fileDownload'
import {
  formatRolesList,
  formatVinculacion,
  getApellidosYNombres,
} from './personalAcademicoSelectors'

export function exportPersonalAsTxt(registros, columnas) {
  const lineas = registros.map((person, index) => {
    const campos = []

    if (columnas.cedula) campos.push(person.cedula)
    if (columnas.nombre) campos.push(getApellidosYNombres(person))
    if (columnas.gradoAcademico) campos.push(person.gradoAcademico)
    if (columnas.tituloProfesional) {
      campos.push(person.tituloProfesional || '—')
    }
    if (columnas.vinculacion) campos.push(formatVinculacion(person))
    if (columnas.roles) campos.push(formatRolesList(person.roles))
    if (columnas.programas) campos.push(person.programas.join(', ') || '—')
    if (columnas.contacto) {
      const tel = person.telefono || 'Sin tel.'
      const correo = person.correo || 'Sin correo'
      campos.push(`${tel} / ${correo}`)
    }
    if (columnas.tutoriasActivas) {
      campos.push(
        `${person.tutoriasActivas} ${person.tutoriasActivas === 1 ? 'tutoría' : 'tutorías'}`,
      )
    }

    return `${index + 1}. ${campos.join(' | ')}`
  })

  const contenido = lineas.join('\r\n')
  const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' })
  triggerBlobDownload(blob, `personal_academico_${getTodayIsoDate()}.txt`)
}
