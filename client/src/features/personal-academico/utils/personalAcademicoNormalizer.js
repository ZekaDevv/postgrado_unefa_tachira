import { normalizeVenezuelanPhonePrefix } from '../../../utils/personFormatters'
import { EMPTY_RECAUDOS_EXTERNOS } from '../constants/personalAcademicoConstants'

export function normalizePersonalRecord(record) {
  const isExterno = record.procedencia === 'Externo'

  return {
    id: String(record.id ?? ''),
    cedula: String(record.cedula ?? '').trim(),
    nombres: String(record.nombres ?? '').trim(),
    apellidos: String(record.apellidos ?? '').trim(),
    telefono: normalizeVenezuelanPhonePrefix(record.telefono),
    correo: String(record.correo ?? '').trim(),
    gradoAcademico: record.gradoAcademico ?? 'Doctorado',
    tituloProfesional: String(record.tituloProfesional ?? '').trim(),
    procedencia: isExterno ? 'Externo' : 'Interno',
    institucionOrigen: isExterno
      ? String(record.institucionOrigen ?? '').trim()
      : '',
    recaudosExterno: isExterno
      ? {
          fondoNegroTitulo: Boolean(record.recaudosExterno?.fondoNegroTitulo),
          sintesisCurricular: Boolean(
            record.recaudosExterno?.sintesisCurricular,
          ),
          copiaCedula: Boolean(record.recaudosExterno?.copiaCedula),
          declaracionNoParentesco: Boolean(
            record.recaudosExterno?.declaracionNoParentesco,
          ),
        }
      : { ...EMPTY_RECAUDOS_EXTERNOS },
    condicion: record.condicion ?? 'Ordinario',
    disponible: Boolean(record.disponible),
    programas: Array.isArray(record.programas) ? [...record.programas] : [],
    roles: Array.isArray(record.roles) ? [...record.roles] : [],
    lineasInvestigacion: Array.isArray(record.lineasInvestigacion)
      ? record.lineasInvestigacion
          .map((item) => String(item).trim())
          .filter(Boolean)
      : [],
    tutoriasActivas: Number.isFinite(Number(record.tutoriasActivas))
      ? Math.max(0, Number(record.tutoriasActivas))
      : 0,
  }
}
