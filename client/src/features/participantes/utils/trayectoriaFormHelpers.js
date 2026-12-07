import {
  PERIODOS_ACADEMICOS,
  REGLAS_NORMATIVAS,
} from '../constants/participantesConstants'

export const ESTADOS_ASIGNATURA = [
  'Cursando',
  'Aprobada',
  'Reprobada',
  'Reconocida',
  'Acreditada',
  'Retirada',
]

export const EMPTY_NEW_ASIGNATURA = {
  codigo: '',
  nombre: '',
  uc: 3,
  periodo: PERIODOS_ACADEMICOS[0],
  calificacion: '',
  estado: 'Cursando',
  intento: 1,
  inasistenciaPct: 0,
}

export function buildTrayectoriaFormState(participante) {
  if (!participante) return null
  const t = participante.trayectoria
  return {
    fotoUrl: participante.fotoUrl ?? '',
    condicionAcademica: participante.condicionAcademica,
    periodoActual: participante.periodoActual ?? PERIODOS_ACADEMICOS[0],
    terminoActual: participante.terminoActual ?? 1,
    inscritoPeriodoActual: Boolean(participante.inscritoPeriodoActual),
    unidadesCreditoAprobadas: t.unidadesCreditoAprobadas,
    ucReconocidasInternas: t.unidadesCreditoReconocidas.internas,
    ucReconocidasExternas: t.unidadesCreditoReconocidas.externas,
    unidadesCreditoAcreditadas: t.unidadesCreditoAcreditadas,
    indiceAcademico: t.indiceAcademico,
    prorrogaAprobadaAnios: t.prorrogaAprobadaAnios,
    idiomaEstado: t.idiomaInstrumental.estado,
    idiomaNota: t.idiomaInstrumental.nota ?? '',
    estudiosIndivAprobados: t.estudiosIndividualizados.aprobados,
    estudiosIndivEnCurso: Boolean(t.estudiosIndividualizados.enCurso),
    investigacionEtapa: t.investigacion.etapa,
    tutorNombre: t.investigacion.tutorNombre,
    tituloTrabajo: t.investigacion.tituloTrabajo,
    asignaturasCursadas: t.asignaturasCursadas.map((a) => ({ ...a })),
  }
}

export function getLimitesReconocimiento(programaCfg) {
  return {
    maxReconInterno: Math.floor(
      (programaCfg.ucMinimas *
        REGLAS_NORMATIVAS.PORCENTAJE_RECONOCIMIENTO_INTERNO_MAX) /
        100,
    ),
    maxReconExterno: Math.floor(
      (programaCfg.ucMinimas *
        REGLAS_NORMATIVAS.PORCENTAJE_RECONOCIMIENTO_EXTERNO_MAX) /
        100,
    ),
  }
}

export function validateNewAsignatura(newAsig) {
  if (!newAsig.codigo.trim() || !newAsig.nombre.trim()) {
    return { error: 'Indica código y nombre de la unidad curricular.' }
  }
  const notaParsed =
    newAsig.calificacion === '' ? null : Number(newAsig.calificacion)
  if (
    notaParsed !== null &&
    (Number.isNaN(notaParsed) || notaParsed < 0 || notaParsed > 20)
  ) {
    return { error: 'La calificación debe estar entre 0 y 20 puntos.' }
  }
  return {
    error: null,
    record: {
      codigo: newAsig.codigo.trim().toUpperCase(),
      nombre: newAsig.nombre.trim(),
      uc: Math.max(1, Number(newAsig.uc) || 3),
      periodo: newAsig.periodo,
      calificacion: notaParsed,
      estado: newAsig.estado,
      intento: Number(newAsig.intento) === 2 ? 2 : 1,
      inasistenciaPct: Math.min(
        100,
        Math.max(0, Number(newAsig.inasistenciaPct) || 0),
      ),
      pruebaSuficiencia: false,
    },
  }
}

export function validateTrayectoriaForm(form, programaCfg) {
  const { maxReconInterno, maxReconExterno } =
    getLimitesReconocimiento(programaCfg)
  const nextErrors = {}

  const indice = Number(form.indiceAcademico)
  if (Number.isNaN(indice) || indice < 0 || indice > 20) {
    nextErrors.indiceAcademico =
      'El índice académico debe estar entre 0,00 y 20,00.'
  }
  const ucAprobadas = Number(form.unidadesCreditoAprobadas)
  if (Number.isNaN(ucAprobadas) || ucAprobadas < 0 || ucAprobadas > 90) {
    nextErrors.unidadesCreditoAprobadas =
      'Ingresa un valor válido de unidades crédito.'
  }
  if (Number(form.ucReconocidasInternas) > maxReconInterno) {
    nextErrors.ucReconocidasInternas = `Máximo ${maxReconInterno} UC (60% del programa).`
  }
  if (Number(form.ucReconocidasExternas) > maxReconExterno) {
    nextErrors.ucReconocidasExternas = `Máximo ${maxReconExterno} UC (40% del programa).`
  }
  if (
    Number(form.unidadesCreditoAcreditadas) > programaCfg.maxAcreditacionUC
  ) {
    nextErrors.unidadesCreditoAcreditadas = `Máximo ${programaCfg.maxAcreditacionUC} UC por baremo.`
  }
  if (form.idiomaNota !== '') {
    const notaIdioma = Number(form.idiomaNota)
    if (Number.isNaN(notaIdioma) || notaIdioma < 0 || notaIdioma > 20) {
      nextErrors.idiomaNota = 'La nota del idioma debe estar entre 0 y 20.'
    }
  }
  return nextErrors
}

export function buildTrayectoriaSavePayload(form, participante) {
  return {
    fotoUrl: String(form.fotoUrl ?? '').trim(),
    condicionAcademica: form.condicionAcademica,
    periodoActual:
      form.condicionAcademica === 'Retirado' ||
      form.condicionAcademica === 'Egresado'
        ? null
        : form.periodoActual,
    terminoActual: Number(form.terminoActual) || null,
    inscritoPeriodoActual: Boolean(form.inscritoPeriodoActual),
    trayectoria: {
      ...participante.trayectoria,
      unidadesCreditoAprobadas: Number(form.unidadesCreditoAprobadas) || 0,
      unidadesCreditoReconocidas: {
        internas: Number(form.ucReconocidasInternas) || 0,
        externas: Number(form.ucReconocidasExternas) || 0,
      },
      unidadesCreditoAcreditadas: Number(form.unidadesCreditoAcreditadas) || 0,
      indiceAcademico: Number(form.indiceAcademico) || 0,
      prorrogaAprobadaAnios: Number(form.prorrogaAprobadaAnios) || 0,
      idiomaInstrumental: {
        ...participante.trayectoria.idiomaInstrumental,
        estado: form.idiomaEstado,
        nota: form.idiomaNota === '' ? null : Number(form.idiomaNota),
      },
      estudiosIndividualizados: {
        aprobados: Number(form.estudiosIndivAprobados) || 0,
        enCurso: Boolean(form.estudiosIndivEnCurso),
      },
      investigacion: {
        ...participante.trayectoria.investigacion,
        etapa: form.investigacionEtapa,
        tutorNombre: form.tutorNombre.trim(),
        tituloTrabajo: form.tituloTrabajo.trim(),
      },
      asignaturasCursadas: form.asignaturasCursadas,
    },
  }
}
