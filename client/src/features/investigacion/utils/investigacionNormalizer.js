import {
  FASES_INVESTIGACION,
  PROGRAMAS_INVESTIGACION,
  REGLAS_POR_NIVEL,
} from '../constants/investigacionConstants'

const DEFAULT_PROGRAMA = PROGRAMAS_INVESTIGACION[0]

function getProgramaMeta(nombrePrograma) {
  return (
    PROGRAMAS_INVESTIGACION.find((p) => p.nombre === nombrePrograma) ??
    DEFAULT_PROGRAMA
  )
}

function resolveFasePorEstado(estado) {
  const faseMatch = FASES_INVESTIGACION.find((fase) =>
    fase.estados.includes(estado),
  )
  return faseMatch ? faseMatch.id : 'proyectos'
}

export function generateNextCodigoExpediente(records) {
  const year = new Date().getFullYear()
  const maxSeq = records.reduce((max, item) => {
    const match = /^INV-\d{4}-(\d+)$/i.exec(String(item?.codigo ?? ''))
    if (!match) return max
    const parsed = Number.parseInt(match[1], 10)
    return Number.isNaN(parsed) ? max : Math.max(max, parsed)
  }, 0)
  return `INV-${year}-${String(maxSeq + 1).padStart(3, '0')}`
}

export function normalizeMiembroJurado(miembro, rolFallback = 'Principal') {
  if (!miembro || typeof miembro !== 'object') {
    return {
      personalId: '', cedula: '', nombres: '', apellidos: '',
      gradoAcademico: 'Maestría', procedencia: 'Interno', institucionOrigen: '',
      rolJurado: rolFallback, inhibido: false, motivoInhibicion: '', sustituyoA: '',
    }
  }
  return {
    personalId: String(miembro.personalId ?? miembro.id ?? '').trim(),
    cedula: String(miembro.cedula ?? '').trim(),
    nombres: String(miembro.nombres ?? '').trim(),
    apellidos: String(miembro.apellidos ?? '').trim(),
    gradoAcademico: String(miembro.gradoAcademico ?? 'Maestría').trim(),
    procedencia: miembro.procedencia === 'Externo' ? 'Externo' : 'Interno',
    institucionOrigen: String(miembro.institucionOrigen ?? '').trim(),
    rolJurado: String(miembro.rolJurado ?? rolFallback).trim(),
    inhibido: Boolean(miembro.inhibido),
    motivoInhibicion: String(miembro.motivoInhibicion ?? '').trim(),
    sustituyoA: String(miembro.sustituyoA ?? '').trim(),
  }
}

function normalizeTutor(tutor) {
  if (!tutor || typeof tutor !== 'object') return null
  const personalId = String(tutor.personalId ?? tutor.id ?? '').trim()
  const nombres = String(tutor.nombres ?? '').trim()
  const apellidos = String(tutor.apellidos ?? '').trim()
  if (!personalId && !nombres && !apellidos) return null

  return {
    personalId,
    cedula: String(tutor.cedula ?? '').trim(),
    nombres,
    apellidos,
    gradoAcademico: String(tutor.gradoAcademico ?? 'Maestría').trim(),
    procedencia: tutor.procedencia === 'Externo' ? 'Externo' : 'Interno',
    institucionOrigen: String(tutor.institucionOrigen ?? '').trim(),
    fechaDesignacion: tutor.fechaDesignacion ?? null,
  }
}

export function normalizeExpedienteInvestigacion(record) {
  const programaMeta = getProgramaMeta(record?.programa)
  const nivel = REGLAS_POR_NIVEL[record?.nivel]
    ? record.nivel
    : programaMeta.nivel
  const reglas = REGLAS_POR_NIVEL[nivel] ?? REGLAS_POR_NIVEL.Maestría
  const estado = String(record?.estado ?? 'Propuesta en Comité').trim()
  const fase = resolveFasePorEstado(estado)

  const participanteRaw = record?.participante ?? {}
  const proyectoRaw = record?.proyecto ?? {}
  const juradoRaw = record?.jurado ?? {}
  const plazosRaw = record?.plazos ?? {}

  const veredictoRaw = record?.veredicto
  const calificaciones = Array.isArray(veredictoRaw?.calificaciones)
    ? veredictoRaw.calificaciones.map((cal) => ({
        personalId: String(cal.personalId ?? '').trim(),
        nombre: String(cal.nombre ?? '').trim(),
        rol: String(cal.rol ?? 'Principal').trim(),
        nota:
          cal.nota === null || cal.nota === undefined
            ? null
            : Math.max(0, Math.min(20, Number(cal.nota))),
      }))
    : []

  return {
    id: String(record?.id ?? '').trim(),
    codigo: String(record?.codigo ?? '').trim(),
    participante: {
      id: String(participanteRaw.id ?? '').trim(),
      expediente: String(participanteRaw.expediente ?? '').trim(),
      cedula: String(participanteRaw.cedula ?? '').trim(),
      nombres: String(participanteRaw.nombres ?? '').trim(),
      apellidos: String(participanteRaw.apellidos ?? '').trim(),
      cohorte: String(participanteRaw.cohorte ?? '').trim(),
    },
    programa: programaMeta.nombre,
    nivel,
    tipoProducto: String(record?.tipoProducto ?? reglas.tipoProducto).trim(),
    lineaInvestigacion: String(
      record?.lineaInvestigacion ?? programaMeta.lineasInvestigacion[0],
    ).trim(),
    modalidadMetodologica: String(
      record?.modalidadMetodologica ?? 'Investigación de Campo',
    ).trim(),
    titulo: String(record?.titulo ?? '').trim(),
    temaBancoId: record?.temaBancoId ?? null,
    estado,
    fase,
    fechaRegistro: record?.fechaRegistro ?? null,
    fechaAprobacionTema: record?.fechaAprobacionTema ?? null,
    actaComiteTema: String(record?.actaComiteTema ?? '').trim(),
    tutor: normalizeTutor(record?.tutor),
    historialTutores: Array.isArray(record?.historialTutores)
      ? record.historialTutores.map((item) => ({
          personalId: String(item.personalId ?? '').trim(),
          nombreCompleto: String(item.nombreCompleto ?? '').trim(),
          gradoAcademico: String(item.gradoAcademico ?? '').trim(),
          fechaInicio: item.fechaInicio ?? null,
          fechaFin: item.fechaFin ?? null,
          fechaSolicitud: item.fechaSolicitud ?? item.fechaFin ?? null,
          motivoCambio: String(item.motivoCambio ?? '').trim(),
          actaComite: String(item.actaComite ?? '').trim(),
          avalComite: String(item.avalComite ?? item.actaComite ?? '').trim(),
          aprobacionConsejoNucleo: String(
            item.aprobacionConsejoNucleo ?? '',
          ).trim(),
        }))
      : [],
    informesSemestrales: Array.isArray(record?.informesSemestrales)
      ? record.informesSemestrales.map((inf, idx) => ({
          id: String(inf.id ?? `INF-${idx + 1}`).trim(),
          periodo: String(inf.periodo ?? '').trim(),
          fecha: inf.fecha ?? null,
          observaciones: String(inf.observaciones ?? '').trim(),
          avalTutor: inf.avalTutor === undefined ? true : Boolean(inf.avalTutor),
        }))
      : [],
    proyecto: {
      paginas: Math.max(0, Number(proyectoRaw.paginas ?? 0)),
      ejemplaresConsignados: Math.max(
        0,
        Number(proyectoRaw.ejemplaresConsignados ?? 0),
      ),
      prerrequisitosVerificados: Boolean(proyectoRaw.prerrequisitosVerificados),
      autorizacionEscritaTutor: Boolean(proyectoRaw.autorizacionEscritaTutor),
      fechaConsignacionProyecto:
        proyectoRaw.fechaConsignacionProyecto ?? null,
      rusticosConsignados: Math.max(
        0,
        Number(proyectoRaw.rusticosConsignados ?? 0),
      ),
      fechaConsignacionRusticos:
        proyectoRaw.fechaConsignacionRusticos ?? null,
      tomoFinalConsignado: Boolean(proyectoRaw.tomoFinalConsignado),
      cdBibliotecaConsignado: Boolean(proyectoRaw.cdBibliotecaConsignado),
      fechaConsignacionTomo: proyectoRaw.fechaConsignacionTomo ?? null,
    },
    jurado: {
      fechaDesignacion: juradoRaw.fechaDesignacion ?? null,
      actaDesignacion: String(juradoRaw.actaDesignacion ?? '').trim(),
      principales: Array.isArray(juradoRaw.principales)
        ? juradoRaw.principales.map((m) =>
            normalizeMiembroJurado(m, 'Principal'),
          )
        : [],
      suplentes: Array.isArray(juradoRaw.suplentes)
        ? juradoRaw.suplentes.map((m) => normalizeMiembroJurado(m, 'Suplente'))
        : [],
    },
    revisiones: Array.isArray(record?.revisiones)
      ? record.revisiones.map((rev) => ({
          id: String(rev.id ?? '').trim(),
          tipoRevision: String(rev.tipoRevision ?? 'Proyecto').trim(),
          dictamen: String(rev.dictamen ?? '').trim(),
          fechaDictamen: rev.fechaDictamen ?? null,
          observaciones: String(rev.observaciones ?? '').trim(),
          fechaLimiteCorreccion: rev.fechaLimiteCorreccion ?? null,
        }))
      : [],
    entrevistaPrivada: record?.entrevistaPrivada
      ? {
          fecha: record.entrevistaPrivada.fecha ?? null,
          modalidad: String(record.entrevistaPrivada.modalidad ?? 'Presencial').trim(),
          numeroActa: String(record.entrevistaPrivada.numeroActa ?? '').trim(),
          asistentes: Array.isArray(record.entrevistaPrivada.asistentes)
            ? record.entrevistaPrivada.asistentes.map((a) => String(a).trim())
            : [],
          resultado: String(record.entrevistaPrivada.resultado ?? '').trim(),
          observacionesPorEscrito: Boolean(record.entrevistaPrivada.observacionesPorEscrito),
          observacionesEstructurales: String(record.entrevistaPrivada.observacionesEstructurales ?? '').trim(),
          observacionesNoEstructurales: String(record.entrevistaPrivada.observacionesNoEstructurales ?? '').trim(),
          plazoEntregaAcordado: record.entrevistaPrivada.plazoEntregaAcordado ?? null,
          observaciones: String(record.entrevistaPrivada.observaciones ?? '').trim(),
        }
      : null,
    defensa: record?.defensa
      ? {
          fecha: record.defensa.fecha ?? null,
          hora: String(record.defensa.hora ?? '').trim(),
          lugar: String(record.defensa.lugar ?? '').trim(),
          modalidad: String(record.defensa.modalidad ?? 'Presencial').trim(),
          duracionEstimadaMin: Math.max(0, Number(record.defensa.duracionEstimadaMin ?? 0)),
          fueraDeCampus: Boolean(record.defensa.fueraDeCampus),
          autorizacionConsejoNucleo: String(record.defensa.autorizacionConsejoNucleo ?? '').trim(),
          suspendida: Boolean(record.defensa.suspendida),
          motivoSuspension: String(record.defensa.motivoSuspension ?? '').trim(),
          nuevaFechaTentativa: record.defensa.nuevaFechaTentativa ?? null,
          sustitucionesJurado: Array.isArray(record.defensa.sustitucionesJurado)
            ? record.defensa.sustitucionesJurado
            : [],
        }
      : null,
    veredicto: veredictoRaw
      ? {
          resultado: String(veredictoRaw.resultado ?? '').trim(),
          calificaciones,
          notaFinal: veredictoRaw.notaFinal === null || veredictoRaw.notaFinal === undefined ? null : Number(veredictoRaw.notaFinal),
          notaDefinitiva: veredictoRaw.notaDefinitiva === null || veredictoRaw.notaDefinitiva === undefined
            ? (veredictoRaw.notaFinal != null ? Math.round(Number(veredictoRaw.notaFinal)) : null)
            : Number(veredictoRaw.notaDefinitiva),
          notaEnLetras: String(veredictoRaw.notaEnLetras ?? '').trim(),
          menciones: Array.isArray(veredictoRaw.menciones) ? veredictoRaw.menciones.map((m) => String(m).trim()) : [],
          nuevaEntregaTresMeses: Boolean(veredictoRaw.nuevaEntregaTresMeses),
          numeroActa: String(veredictoRaw.numeroActa ?? '').trim(),
          copiasActaEmitidas: Math.max(0, Number(veredictoRaw.copiasActaEmitidas ?? reglas.copiasActa)),
          copiasActaEntregadas: Boolean(veredictoRaw.copiasActaEntregadas),
          fechaVeredicto: veredictoRaw.fechaVeredicto ?? null,
          observaciones: String(veredictoRaw.observaciones ?? '').trim(),
        }
      : null,
    plazos: {
      fechaLimiteRevisionProyecto:
        plazosRaw.fechaLimiteRevisionProyecto ?? null,
      fechaLimiteCorreccionProyecto:
        plazosRaw.fechaLimiteCorreccionProyecto ?? null,
      fechaLimiteEntregaRusticos: plazosRaw.fechaLimiteEntregaRusticos ?? null,
      fechaLimiteDefensa: plazosRaw.fechaLimiteDefensa ?? null,
      fechaLimiteTomoCorregido: plazosRaw.fechaLimiteTomoCorregido ?? null,
    },
    observaciones: String(record?.observaciones ?? '').trim(),
  }
}

export function normalizeTemaBanco(tema) {
  const programaMeta = getProgramaMeta(tema?.programa)
  return {
    id: String(tema?.id ?? '').trim(),
    titulo: String(tema?.titulo ?? '').trim(),
    programa: programaMeta.nombre,
    lineaInvestigacion: String(
      tema?.lineaInvestigacion ?? programaMeta.lineasInvestigacion[0],
    ).trim(),
    comiteProponente: String(
      tema?.comiteProponente ?? `Comité Académico de ${programaMeta.nombre}`,
    ).trim(),
    disponible:
      tema?.disponible === undefined ? true : Boolean(tema.disponible),
    descripcion: String(tema?.descripcion ?? '').trim(),
    fechaPublicacion: tema?.fechaPublicacion ?? null,
  }
}
