import {
  formatCedulaConPuntos,
  normalizeCedulaDigits,
  parseVenezuelanCedula,
  parseVenezuelanPhone,
} from '../../../utils/personFormatters'
import {
  CODIGOS_AREA_VENEZUELA,
  EMPTY_RECAUDOS_EXTERNOS,
  RECAUDOS_EXTERNOS,
} from '../constants/personalAcademicoConstants'

export function buildInitialPersonalFormState(initialData) {
  const cedulaParsed = parseVenezuelanCedula(initialData?.cedula)
  const telefonoParsed = parseVenezuelanPhone(
    initialData?.telefono,
    CODIGOS_AREA_VENEZUELA,
  )

  if (!initialData) {
    return {
      cedulaNac: 'V-',
      cedulaNum: '',
      nombres: '',
      apellidos: '',
      telefonoCod: '0414',
      telefonoNum: '',
      correo: '',
      gradoAcademico: 'Doctorado',
      tituloProfesional: '',
      procedencia: 'Interno',
      institucionOrigen: '',
      recaudosExterno: { ...EMPTY_RECAUDOS_EXTERNOS },
      condicion: 'Ordinario',
      disponible: true,
      programas: [],
      roles: [],
      lineasInvestigacion: [],
    }
  }

  return {
    cedulaNac: cedulaParsed.nacionalidad,
    cedulaNum: cedulaParsed.numero,
    nombres: initialData.nombres ?? '',
    apellidos: initialData.apellidos ?? '',
    telefonoCod: telefonoParsed.codigo,
    telefonoNum: telefonoParsed.numero,
    correo: initialData.correo ?? '',
    gradoAcademico: initialData.gradoAcademico ?? 'Doctorado',
    tituloProfesional: initialData.tituloProfesional ?? '',
    procedencia: initialData.procedencia ?? 'Interno',
    institucionOrigen: initialData.institucionOrigen ?? '',
    recaudosExterno: {
      ...EMPTY_RECAUDOS_EXTERNOS,
      ...(initialData.recaudosExterno ?? {}),
    },
    condicion: initialData.condicion ?? 'Ordinario',
    disponible: Boolean(initialData.disponible),
    programas: Array.isArray(initialData.programas)
      ? [...initialData.programas]
      : [],
    roles: Array.isArray(initialData.roles) ? [...initialData.roles] : [],
    lineasInvestigacion: Array.isArray(initialData.lineasInvestigacion)
      ? [...initialData.lineasInvestigacion]
      : [],
  }
}

export function validatePersonalForm(form, existingRecords = [], editingId) {
  const nextErrors = {}

  const cedulaDigits = form.cedulaNum.trim()
  if (!cedulaDigits) {
    nextErrors.cedula = 'Ingrese los dígitos de la cédula de identidad.'
  } else if (cedulaDigits.length < 5 || cedulaDigits.length > 8) {
    nextErrors.cedula = 'La cédula debe contener entre 5 y 8 dígitos.'
  } else {
    const duplicate = existingRecords.some(
      (item) =>
        item.id !== editingId &&
        normalizeCedulaDigits(item.cedula) === cedulaDigits &&
        item.cedula.startsWith(form.cedulaNac),
    )
    if (duplicate) {
      nextErrors.cedula =
        'Ya existe un registro con esta cédula en el directorio.'
    }
  }

  const telefonoDigits = form.telefonoNum.trim()
  if (!telefonoDigits) {
    nextErrors.telefono = 'Ingrese los 7 dígitos del número de teléfono.'
  } else if (telefonoDigits.length !== 7) {
    nextErrors.telefono =
      'El número de teléfono debe tener exactamente 7 dígitos.'
  }

  if (!form.nombres.trim()) {
    nextErrors.nombres = 'Ingrese los nombres.'
  }
  if (!form.apellidos.trim()) {
    nextErrors.apellidos = 'Ingrese los apellidos.'
  }
  if (!form.correo.trim()) {
    nextErrors.correo = 'Ingrese el correo electrónico.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
    nextErrors.correo = 'Ingrese un correo electrónico válido.'
  }

  if (!form.tituloProfesional.trim()) {
    nextErrors.tituloProfesional = 'Ingrese el título profesional obtenido.'
  }

  if (form.procedencia === 'Externo') {
    if (!form.institucionOrigen.trim()) {
      nextErrors.institucionOrigen =
        'Indique la institución de origen del personal externo.'
    }
    const allRecaudosChecked = RECAUDOS_EXTERNOS.every((item) =>
      Boolean(form.recaudosExterno[item.key]),
    )
    if (!allRecaudosChecked) {
      nextErrors.recaudosExterno =
        'Debe verificar todos los recaudos obligatorios para personal externo.'
    }
  }

  if (form.programas.length === 0) {
    nextErrors.programas =
      'Seleccione al menos un programa de postgrado adscrito.'
  }

  if (form.roles.length === 0) {
    nextErrors.roles = 'Seleccione al menos un rol académico habilitado.'
  }

  if (form.lineasInvestigacion.length === 0) {
    nextErrors.lineasInvestigacion =
      'Seleccione al menos una línea oficial de investigación.'
  }

  return nextErrors
}

export function buildPersonalSavePayload(form) {
  return {
    cedula: formatCedulaConPuntos(form.cedulaNac, form.cedulaNum),
    nombres: form.nombres.trim(),
    apellidos: form.apellidos.trim(),
    telefono: `${form.telefonoCod}-${form.telefonoNum}`,
    correo: form.correo.trim(),
    gradoAcademico: form.gradoAcademico,
    tituloProfesional: form.tituloProfesional.trim(),
    procedencia: form.procedencia,
    institucionOrigen:
      form.procedencia === 'Externo' ? form.institucionOrigen.trim() : '',
    recaudosExterno:
      form.procedencia === 'Externo'
        ? form.recaudosExterno
        : { ...EMPTY_RECAUDOS_EXTERNOS },
    condicion: form.condicion,
    disponible: form.disponible,
    programas: form.programas,
    roles: form.roles,
    lineasInvestigacion: form.lineasInvestigacion,
  }
}
