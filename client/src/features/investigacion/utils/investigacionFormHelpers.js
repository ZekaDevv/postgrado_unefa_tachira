import {
  MODALIDADES_METODOLOGICAS,
  PROGRAMAS_INVESTIGACION,
  REGLAS_EVALUACION_INVESTIGACION,
} from '../constants/investigacionConstants'
import {
  calcularPromedioJurado,
  getProgramaInvestigacionConfig,
  validarComposicionJurado,
  validarGradoTutor,
} from './investigacionSelectors'

export function buildInitialExpedienteForm(
  expediente,
  temaBanco = null,
  defaultPrograma = '',
) {
  if (!expediente) {
    const programaObjetivo = temaBanco
      ? getProgramaInvestigacionConfig(temaBanco.programa)
      : defaultPrograma
        ? getProgramaInvestigacionConfig(defaultPrograma)
        : PROGRAMAS_INVESTIGACION[0]
    return {
      participanteId: '',
      participanteExpediente: '',
      participanteCedula: '',
      participanteNombres: '',
      participanteApellidos: '',
      participanteCohorte: '2026-I',
      programa: programaObjetivo.nombre,
      lineaInvestigacion:
        temaBanco?.lineaInvestigacion ||
        programaObjetivo.lineasInvestigacion[0],
      modalidadMetodologica: MODALIDADES_METODOLOGICAS[0],
      titulo: temaBanco?.titulo ?? '',
      temaBancoId: temaBanco?.id ?? '',
      estado: 'Propuesta en Comité',
      tutorId: '',
      tutorCedula: '',
      tutorNombres: '',
      tutorApellidos: '',
      tutorGrado: programaObjetivo.reglas.gradoMinimoTutor,
      tutorProcedencia: 'Interno',
      tutorInstitucion: '',
      paginas: '',
      ejemplaresConsignados: 0,
      prerrequisitosVerificados: false,
      autorizacionEscritaTutor: false,
      informesSemestrales: [],
      observaciones: temaBanco?.descripcion ?? '',
    }
  }

  return {
    participanteId: expediente.participante?.id ?? '',
    participanteExpediente: expediente.participante?.expediente ?? '',
    participanteCedula: expediente.participante?.cedula ?? '',
    participanteNombres: expediente.participante?.nombres ?? '',
    participanteApellidos: expediente.participante?.apellidos ?? '',
    participanteCohorte: expediente.participante?.cohorte ?? '',
    programa: expediente.programa,
    lineaInvestigacion: expediente.lineaInvestigacion,
    modalidadMetodologica:
      expediente.modalidadMetodologica ?? MODALIDADES_METODOLOGICAS[0],
    titulo: expediente.titulo,
    temaBancoId: expediente.temaBancoId ?? '',
    estado: expediente.estado,
    tutorId: expediente.tutor?.personalId ?? '',
    tutorCedula: expediente.tutor?.cedula ?? '',
    tutorNombres: expediente.tutor?.nombres ?? '',
    tutorApellidos: expediente.tutor?.apellidos ?? '',
    tutorGrado: expediente.tutor?.gradoAcademico ?? 'Maestría',
    tutorProcedencia: expediente.tutor?.procedencia ?? 'Interno',
    tutorInstitucion: expediente.tutor?.institucionOrigen ?? '',
    paginas: expediente.proyecto?.paginas ?? '',
    ejemplaresConsignados: expediente.proyecto?.ejemplaresConsignados ?? 0,
    prerrequisitosVerificados: Boolean(
      expediente.proyecto?.prerrequisitosVerificados,
    ),
    autorizacionEscritaTutor: Boolean(
      expediente.proyecto?.autorizacionEscritaTutor,
    ),
    informesSemestrales: Array.isArray(expediente.informesSemestrales)
      ? expediente.informesSemestrales
      : [],
    observaciones: expediente.observaciones ?? '',
  }
}

export function validateExpedienteForm(form) {
  const errors = {}
  const programaCfg = getProgramaInvestigacionConfig(form.programa)

  if (!String(form.participanteCedula ?? '').trim()) {
    errors.participanteCedula = 'Selecciona o ingresa la cédula del participante.'
  }
  if (!String(form.participanteNombres ?? '').trim()) {
    errors.participanteNombres = 'Ingresa los nombres del participante.'
  }
  if (!String(form.participanteApellidos ?? '').trim()) {
    errors.participanteApellidos = 'Ingresa los apellidos del participante.'
  }
  if (!String(form.titulo ?? '').trim()) {
    errors.titulo = 'Ingresa el título tentativo o definitivo del trabajo.'
  }
  if (!String(form.lineaInvestigacion ?? '').trim()) {
    errors.lineaInvestigacion = 'Selecciona una línea de investigación.'
  }

  if (String(form.tutorNombres ?? '').trim()) {
    const validacionTutor = validarGradoTutor(form.tutorGrado, form.programa)
    if (!validacionTutor.valido) {
      errors.tutorGrado = validacionTutor.motivo
    }
  }

  if (form.paginas !== '' && form.paginas !== null && form.paginas !== undefined) {
    const paginasNum = Number(form.paginas)
    if (Number.isNaN(paginasNum) || paginasNum < 0) {
      errors.paginas = 'La extensión en páginas debe ser un número positivo.'
    } else if (paginasNum > programaCfg.reglas.maxPaginasProyecto) {
      errors.paginas = `La extensión máxima del proyecto en ${programaCfg.nivel} es ${programaCfg.reglas.maxPaginasProyecto} páginas.`
    }
  }

  return errors
}

export function buildExpedienteSavePayload(form, existingExpediente = null) {
  const programaCfg = getProgramaInvestigacionConfig(form.programa)
  const hasTutor = Boolean(String(form.tutorNombres ?? '').trim())

  return {
    participante: {
      id: String(form.participanteId ?? '').trim(),
      expediente: String(form.participanteExpediente ?? '').trim(),
      cedula: String(form.participanteCedula ?? '').trim().toUpperCase(),
      nombres: String(form.participanteNombres ?? '').trim(),
      apellidos: String(form.participanteApellidos ?? '').trim(),
      cohorte: String(form.participanteCohorte ?? '').trim(),
    },
    programa: programaCfg.nombre,
    nivel: programaCfg.nivel,
    tipoProducto: programaCfg.reglas.tipoProducto,
    lineaInvestigacion: String(form.lineaInvestigacion ?? '').trim(),
    modalidadMetodologica: String(
      form.modalidadMetodologica ?? MODALIDADES_METODOLOGICAS[0],
    ).trim(),
    titulo: String(form.titulo ?? '').trim(),
    temaBancoId: form.temaBancoId ? String(form.temaBancoId).trim() : null,
    estado: form.estado || existingExpediente?.estado || 'Propuesta en Comité',
    tutor: hasTutor
      ? {
          personalId: String(form.tutorId ?? '').trim(),
          cedula: String(form.tutorCedula ?? '').trim(),
          nombres: String(form.tutorNombres ?? '').trim(),
          apellidos: String(form.tutorApellidos ?? '').trim(),
          gradoAcademico: form.tutorGrado,
          procedencia: form.tutorProcedencia === 'Externo' ? 'Externo' : 'Interno',
          institucionOrigen: String(form.tutorInstitucion ?? '').trim(),
          fechaDesignacion:
            existingExpediente?.tutor?.fechaDesignacion ??
            new Date().toISOString().slice(0, 10),
        }
      : null,
    informesSemestrales: Array.isArray(form.informesSemestrales)
      ? form.informesSemestrales
      : (existingExpediente?.informesSemestrales ?? []),
    proyecto: {
      ...(existingExpediente?.proyecto ?? {}),
      paginas: Number(form.paginas || 0),
      ejemplaresConsignados: Number(form.ejemplaresConsignados || 0),
      prerrequisitosVerificados: Boolean(form.prerrequisitosVerificados),
      autorizacionEscritaTutor: Boolean(form.autorizacionEscritaTutor),
      fechaConsignacionProyecto:
        form.estado === 'Proyecto Consignado'
          ? (existingExpediente?.proyecto?.fechaConsignacionProyecto ??
            new Date().toISOString().slice(0, 10))
          : (existingExpediente?.proyecto?.fechaConsignacionProyecto ?? null),
    },
    observaciones: String(form.observaciones ?? '').trim(),
  }
}

export function validateJuradoForm(juradoPayload, expediente) {
  const simulado = {
    ...expediente,
    jurado: {
      ...(expediente?.jurado ?? {}),
      principales: juradoPayload?.principales ?? [],
      suplentes: juradoPayload?.suplentes ?? [],
    },
  }
  const resultado = validarComposicionJurado(simulado)
  const errors = {}
  if (!String(juradoPayload?.actaDesignacion ?? '').trim()) {
    errors.actaDesignacion = 'Indica el número de acta o resolución del jurado.'
  }
  if (!resultado.valido) {
    errors.composicion = resultado.errores.join(' ')
  }
  return errors
}

export function validateVeredictoForm(veredictoPayload) {
  const errors = {}
  const calificaciones = veredictoPayload?.calificaciones ?? []

  if (calificaciones.length === 0) {
    errors.calificaciones = 'Registra las calificaciones del jurado evaluador.'
  } else {
    const invalida = calificaciones.some((c) => {
      const nota = Number(c.nota)
      return (
        c.nota === '' ||
        c.nota === null ||
        c.nota === undefined ||
        Number.isNaN(nota) ||
        nota < REGLAS_EVALUACION_INVESTIGACION.ESCALA_MIN ||
        nota > REGLAS_EVALUACION_INVESTIGACION.ESCALA_MAX
      )
    })
    if (invalida) {
      errors.calificaciones = `Todas las notas deben estar entre ${REGLAS_EVALUACION_INVESTIGACION.ESCALA_MIN} y ${REGLAS_EVALUACION_INVESTIGACION.ESCALA_MAX}.`
    }
  }

  if (!String(veredictoPayload?.numeroActa ?? '').trim()) {
    errors.numeroActa = 'Ingresa el número de acta del veredicto.'
  }

  const { aprobado } = calcularPromedioJurado(calificaciones)
  if (!aprobado && (veredictoPayload?.menciones?.length ?? 0) > 0) {
    errors.menciones = `Solo pueden otorgarse menciones con nota promedio ≥ ${REGLAS_EVALUACION_INVESTIGACION.NOTA_MINIMA_APROBATORIA}.`
  }

  return errors
}

export function buildInitialTemaBancoForm(tema = null) {
  const defaultPrograma = PROGRAMAS_INVESTIGACION[0]
  if (!tema) {
    return {
      titulo: '',
      programa: defaultPrograma.nombre,
      lineaInvestigacion: defaultPrograma.lineasInvestigacion[0],
      comiteProponente: `Comité Académico de ${defaultPrograma.nombre}`,
      descripcion: '',
      disponible: true,
    }
  }
  return {
    titulo: tema.titulo,
    programa: tema.programa,
    lineaInvestigacion: tema.lineaInvestigacion,
    comiteProponente: tema.comiteProponente,
    descripcion: tema.descripcion,
    disponible: Boolean(tema.disponible),
  }
}

export function validateTemaBancoForm(form) {
  const errors = {}
  if (!String(form.titulo ?? '').trim()) {
    errors.titulo = 'Ingresa el título del tema propuesto.'
  }
  if (!String(form.programa ?? '').trim()) {
    errors.programa = 'Selecciona el programa de postgrado.'
  }
  if (!String(form.lineaInvestigacion ?? '').trim()) {
    errors.lineaInvestigacion = 'Selecciona la línea de investigación.'
  }
  return errors
}
