import {
  ESTADOS_COHORTE,
  ESTADOS_PERIODO,
  ESTADOS_SECCION,
  PROGRAMAS_CATALOGO,
} from '../constants/programacionConstants'
import { parseAulaNumero } from './programacionNormalizer'

export { formatDateVe } from './programacionDateHelpers'

export function buildInitialPeriodoForm(periodo) {
  if (!periodo) {
    return {
      codigo: '',
      nombre: '',
      estado: ESTADOS_PERIODO[0],
      esActivo: false,
      inicioClases: '',
      finClases: '',
      observaciones: '',
    }
  }
  return {
    codigo: periodo.codigo ?? '',
    nombre: periodo.nombre ?? '',
    estado: periodo.estado ?? ESTADOS_PERIODO[0],
    esActivo: Boolean(periodo.esActivo),
    inicioClases: periodo.fechas?.inicioClases ?? '',
    finClases: periodo.fechas?.finClases ?? '',
    observaciones: periodo.observaciones ?? '',
  }
}

export function validatePeriodoForm(form, periodos = [], editingId = null) {
  const errors = {}
  const codigo = form.codigo.trim()
  if (!codigo) errors.codigo = 'Ingresa el código del período (ej. 2027-1).'
  else if (
    periodos.some(
      (item) =>
        item.id !== editingId &&
        item.codigo.toLowerCase() === codigo.toLowerCase(),
    )
  ) {
    errors.codigo = 'Ya existe un período registrado con este código.'
  }

  if (!form.nombre.trim()) errors.nombre = 'Ingresa el nombre institucional.'
  if (!form.inicioClases) errors.inicioClases = 'Selecciona fecha de inicio.'
  if (!form.finClases) errors.finClases = 'Selecciona fecha de culminación.'
  if (
    form.inicioClases &&
    form.finClases &&
    form.inicioClases >= form.finClases
  ) {
    errors.finClases = 'El fin de clases debe ser posterior al inicio.'
  }

  return errors
}

export function buildInitialCohorteForm(
  cohorte,
  periodo,
  preselectedProgramaId = '',
) {
  if (!cohorte) {
    return {
      programaId: preselectedProgramaId || PROGRAMAS_CATALOGO[0].id,
      codigoCohorte: '',
      termino: 1,
      fechaApertura: periodo?.fechas?.inicioClases ?? '',
      cupoReferencial: 25,
      estado: ESTADOS_COHORTE[1],
      observaciones: '',
    }
  }
  return {
    programaId: cohorte.programaId ?? PROGRAMAS_CATALOGO[0].id,
    codigoCohorte: cohorte.codigoCohorte ?? '',
    termino: cohorte.termino ?? 1,
    fechaApertura: cohorte.fechaApertura ?? '',
    cupoReferencial: cohorte.cupoReferencial ?? 25,
    estado: cohorte.estado ?? ESTADOS_COHORTE[1],
    observaciones: cohorte.observaciones ?? '',
  }
}

export function validateCohorteForm(
  form,
  cohortes = [],
  periodoId,
  editingId = null,
) {
  const errors = {}
  const codigo = form.codigoCohorte.trim()
  if (!form.programaId) errors.programaId = 'Selecciona un programa.'
  if (!codigo) {
    errors.codigoCohorte = 'Ingresa el código de cohorte (ej. 2026-I).'
  } else if (
    cohortes.some(
      (item) =>
        item.id !== editingId &&
        item.periodoId === periodoId &&
        item.programaId === form.programaId &&
        item.codigoCohorte.toLowerCase() === codigo.toLowerCase(),
    )
  ) {
    errors.codigoCohorte =
      'Ya existe esta cohorte para el programa en el período seleccionado.'
  }

  const termino = Number.parseInt(form.termino, 10)
  if (!Number.isFinite(termino) || termino < 1 || termino > 12) {
    errors.termino = 'El término debe estar entre 1 y 12.'
  }
  if (!form.fechaApertura) errors.fechaApertura = 'Selecciona la fecha de apertura.'

  const cupo = Number.parseInt(form.cupoReferencial, 10)
  if (!Number.isFinite(cupo) || cupo < 1 || cupo > 200) {
    errors.cupoReferencial = 'Ingresa un cupo válido (1 a 200).'
  }
  return errors
}

export function buildInitialSeccionForm(
  seccion,
  { cohorteId = '', cohortesPeriodo = [] } = {},
) {
  if (!seccion) {
    const defaultCohorteId = cohorteId || cohortesPeriodo[0]?.id || ''
    return {
      cohorteId: defaultCohorteId,
      codigoAsignatura: '',
      nombreAsignatura: '',
      seccion: '01',
      unidadesCredito: 3,
      cupoMaximo: 25,
      estado: ESTADOS_SECCION[0],
      docenteId: '',
      propuestoPorComite: true,
      horarios: [{ horaInicio: '08:00', horaFin: '12:00', aulaNumero: '' }],
      observaciones: '',
    }
  }
  return {
    cohorteId: seccion.cohorteId ?? '',
    codigoAsignatura: seccion.codigoAsignatura ?? '',
    nombreAsignatura: seccion.nombreAsignatura ?? '',
    seccion: seccion.seccion ?? '01',
    unidadesCredito: seccion.unidadesCredito ?? 3,
    cupoMaximo: seccion.cupoMaximo ?? 25,
    estado: seccion.estado ?? ESTADOS_SECCION[0],
    docenteId: seccion.docente?.docenteId ?? '',
    propuestoPorComite: Boolean(seccion.docente?.propuestoPorComite),
    horarios:
      seccion.horarios?.length > 0
        ? seccion.horarios.map((h) => ({
            horaInicio: h.horaInicio,
            horaFin: h.horaFin,
            aulaNumero: h.aulaNumero ? String(h.aulaNumero) : '',
          }))
        : [],
    observaciones: seccion.observaciones ?? '',
  }
}

export function validateSeccionForm(
  form,
  secciones = [],
  periodoId,
  editingId = null,
) {
  const errors = {}
  if (!form.cohorteId) errors.cohorteId = 'Selecciona una cohorte del período.'

  const codigo = form.codigoAsignatura.trim().toUpperCase()
  const sec = form.seccion.trim()
  if (!codigo) errors.codigoAsignatura = 'Ingresa el código de la unidad curricular.'
  if (!sec) errors.seccion = 'Indica el número de sección.'
  if (
    codigo &&
    sec &&
    secciones.some(
      (item) =>
        item.id !== editingId &&
        item.periodoId === periodoId &&
        item.codigoAsignatura.toUpperCase() === codigo &&
        item.seccion.toLowerCase() === sec.toLowerCase(),
    )
  ) {
    errors.seccion = `Ya existe la sección ${sec} para ${codigo} en este período.`
  }

  if (!form.nombreAsignatura.trim()) {
    errors.nombreAsignatura = 'Ingresa el nombre de la unidad curricular.'
  }

  const uc = Number.parseInt(form.unidadesCredito, 10)
  if (!Number.isFinite(uc) || uc < 1 || uc > 12) {
    errors.unidadesCredito = 'Entre 1 y 12 UC.'
  }

  const cupo = Number.parseInt(form.cupoMaximo, 10)
  if (!Number.isFinite(cupo) || cupo < 1 || cupo > 200) {
    errors.cupoMaximo = 'Entre 1 y 200 cupos.'
  }

  if (!form.docenteId) {
    errors.docenteId = 'Selecciona un docente para la sección.'
  }

  for (let i = 0; i < form.horarios.length; i += 1) {
    const bloque = form.horarios[i]
    if (!bloque.horaInicio || !bloque.horaFin) {
      errors.horarios = `Completa hora de inicio y fin en el bloque #${i + 1}.`
      break
    }
    if (bloque.horaInicio >= bloque.horaFin) {
      errors.horarios = `En el bloque #${i + 1}, la hora fin debe ser mayor a la hora inicio.`
      break
    }
    if (!parseAulaNumero(bloque.aulaNumero)) {
      errors.horarios = `Selecciona un número de aula válido (1 o mayor) en el bloque #${i + 1}.`
      break
    }
  }

  return errors
}
