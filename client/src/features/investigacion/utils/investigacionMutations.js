import {
  generateSequentialId,
  getNombreCompleto,
} from '../../../utils/personFormatters'
import {
  addBusinessDaysIso,
  applyEmitirVeredicto,
  applyGuardarActaEntrevistaPrivada,
  applyProgramarDefensa,
  applySuspenderDefensa,
  applySustituirMiembroJurado,
  todayIso,
} from './investigacionDefensaMutations'
import {
  generateNextCodigoExpediente,
  normalizeExpedienteInvestigacion,
  normalizeTemaBanco,
} from './investigacionNormalizer'
import { getReglasNivel } from './investigacionSelectors'

export {
  applyEmitirVeredicto,
  applyGuardarActaEntrevistaPrivada,
  applyProgramarDefensa,
  applySuspenderDefensa,
  applySustituirMiembroJurado,
}

export function buildNewTemaBanco(temas, payload) {
  const id = generateSequentialId(temas, 'TEMA')
  return normalizeTemaBanco({
    ...payload,
    id,
    fechaPublicacion: payload.fechaPublicacion || todayIso(),
  })
}

export function applyToggleDisponibilidadTema(temas, id) {
  return temas.map((tema) =>
    tema.id === id
      ? normalizeTemaBanco({ ...tema, disponible: !tema.disponible })
      : tema,
  )
}

export function buildNewExpedienteInvestigacion(records, payload) {
  const id = generateSequentialId(records, 'INV')
  const codigo =
    payload.codigo?.trim() || generateNextCodigoExpediente(records)
  const fechaRegistro = payload.fechaRegistro || todayIso()

  return normalizeExpedienteInvestigacion({
    ...payload,
    id,
    codigo,
    fechaRegistro,
    estado: payload.estado || 'Propuesta en Comité',
  })
}

export function applyUpdateExpediente(records, id, payload) {
  return records.map((item) => {
    if (item.id !== id) return item
    return normalizeExpedienteInvestigacion({
      ...item,
      ...payload,
      id: item.id,
      codigo: item.codigo,
    })
  })
}

export function applyAprobarTema(
  records,
  id,
  { actaComite = '', fechaAprobacion = '', observaciones = '' } = {},
) {
  const fecha = fechaAprobacion || todayIso()
  return records.map((item) => {
    if (item.id !== id) return item
    return normalizeExpedienteInvestigacion({
      ...item,
      estado: 'Tema Aprobado',
      fechaAprobacionTema: fecha,
      actaComiteTema: actaComite || item.actaComiteTema,
      observaciones: observaciones || item.observaciones,
    })
  })
}

export function applyCambioTutor(
  records,
  id,
  {
    nuevoTutor,
    motivo = '',
    fechaCambio = '',
    fechaSolicitud = '',
    actaComite = '',
    avalComite = '',
    aprobacionConsejoNucleo = '',
  },
) {
  const fecha = fechaCambio || todayIso()
  const fechaSol = fechaSolicitud || fecha
  return records.map((item) => {
    if (item.id !== id) return item

    const historial = [...item.historialTutores]
    if (item.tutor) {
      historial.push({
        personalId: item.tutor.personalId,
        nombreCompleto: getNombreCompleto(item.tutor),
        gradoAcademico: item.tutor.gradoAcademico,
        fechaInicio: item.tutor.fechaDesignacion ?? item.fechaRegistro,
        fechaFin: fecha,
        fechaSolicitud: fechaSol,
        motivoCambio: motivo || 'Reasignación aprobada por Comité Académico.',
        actaComite: actaComite || avalComite,
        avalComite: avalComite || actaComite,
        aprobacionConsejoNucleo,
      })
    }

    return normalizeExpedienteInvestigacion({
      ...item,
      tutor: {
        ...nuevoTutor,
        fechaDesignacion: fecha,
      },
      historialTutores: historial,
    })
  })
}

export function applyConsignarProyecto(records, id, payload = {}) {
  const fecha = payload.fechaConsignacion || todayIso()
  return records.map((item) => {
    if (item.id !== id) return item
    const reglas = getReglasNivel(item.nivel)
    return normalizeExpedienteInvestigacion({
      ...item,
      estado: 'Proyecto Consignado',
      proyecto: {
        ...item.proyecto,
        paginas: payload.paginas ?? item.proyecto.paginas,
        ejemplaresConsignados:
          payload.ejemplaresConsignados ||
          item.proyecto.ejemplaresConsignados ||
          reglas.ejemplaresProyecto,
        prerrequisitosVerificados:
          payload.prerrequisitosVerificados ?? true,
        autorizacionEscritaTutor:
          payload.autorizacionEscritaTutor ?? true,
        fechaConsignacionProyecto:
          item.proyecto.fechaConsignacionProyecto || fecha,
      },
    })
  })
}

export function applyAsignarJurado(
  records,
  id,
  {
    principales = [],
    suplentes = [],
    fechaDesignacion = '',
    actaDesignacion = '',
  },
) {
  const fecha = fechaDesignacion || todayIso()
  return records.map((item) => {
    if (item.id !== id) return item
    const reglas = getReglasNivel(item.nivel)
    const fechaLimiteRevision = addBusinessDaysIso(
      fecha,
      reglas.diasHabilesRevisionProyecto,
    )
    const nextEstado =
      item.estado === 'Proyecto Consignado' ||
      item.estado === 'Jurado por Designar'
        ? 'Proyecto en Revisión'
        : item.estado

    return normalizeExpedienteInvestigacion({
      ...item,
      estado: nextEstado,
      jurado: {
        fechaDesignacion: fecha,
        actaDesignacion: actaDesignacion || item.jurado.actaDesignacion,
        principales,
        suplentes,
      },
      plazos: {
        ...item.plazos,
        fechaLimiteRevisionProyecto: fechaLimiteRevision,
      },
    })
  })
}

export function applyRegistrarDictamenRevision(
  records,
  id,
  {
    tipoRevision = 'Proyecto',
    dictamen,
    observaciones = '',
    fechaDictamen = '',
    fechaLimiteCorreccion = '',
  },
) {
  const fecha = fechaDictamen || todayIso()
  return records.map((item) => {
    if (item.id !== id) return item
    const reglas = getReglasNivel(item.nivel)
    const allRevs = records.flatMap((exp) => exp.revisiones)
    const revId = generateSequentialId(allRevs, 'REV')

    let nextEstado = item.estado
    let nextCorreccionLimite = item.plazos.fechaLimiteCorreccionProyecto
    let nextEntregaRusticosLimite = item.plazos.fechaLimiteEntregaRusticos

    if (
      dictamen === 'Requiere correcciones' ||
      dictamen === 'Aprobado con Observaciones'
    ) {
      nextEstado = 'Correcciones de Proyecto'
      nextCorreccionLimite =
        fechaLimiteCorreccion ||
        addBusinessDaysIso(fecha, reglas.diasHabilesCorreccionProyecto)
    } else if (dictamen === 'No Aprobado' || dictamen === 'Rechazado') {
      nextEstado = 'No Aprobado'
    } else if (
      dictamen === 'Aprobado' ||
      dictamen === 'Aprobado sin observaciones' ||
      dictamen === 'Aprobado con observaciones menores'
    ) {
      if (tipoRevision === 'Rústico') {
        nextEstado = 'Entrevista Privada'
      } else {
        nextEstado = 'Rústico en Revisión'
        nextEntregaRusticosLimite = addBusinessDaysIso(
          fecha,
          reglas.diasHabilesEntregaRusticos,
        )
      }
    }

    return normalizeExpedienteInvestigacion({
      ...item,
      estado: nextEstado,
      revisiones: [
        ...item.revisiones,
        {
          id: revId,
          tipoRevision,
          dictamen,
          fechaDictamen: fecha,
          observaciones,
          fechaLimiteCorreccion: nextCorreccionLimite,
        },
      ],
      plazos: {
        ...item.plazos,
        fechaLimiteCorreccionProyecto: nextCorreccionLimite,
        fechaLimiteEntregaRusticos: nextEntregaRusticosLimite,
      },
    })
  })
}
