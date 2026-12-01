import { getNombreCompleto } from '../../../utils/personFormatters'
import { REGLAS_EVALUACION_INVESTIGACION } from '../constants/investigacionConstants'
import { normalizeExpedienteInvestigacion } from './investigacionNormalizer'
import {
  calcularNotaArt110,
  getReglasNivel,
} from './investigacionSelectors'

export function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

export function addDaysIso(dateIso, days) {
  const base = new Date(`${dateIso}T00:00:00`)
  base.setDate(base.getDate() + days)
  return base.toISOString().slice(0, 10)
}

export function addBusinessDaysIso(dateIso, businessDays) {
  const cursor = new Date(`${dateIso}T00:00:00`)
  let remaining = Math.max(0, businessDays)
  while (remaining > 0) {
    cursor.setDate(cursor.getDate() + 1)
    const day = cursor.getDay()
    if (day !== 0 && day !== 6) remaining -= 1
  }
  return cursor.toISOString().slice(0, 10)
}

export function applyGuardarActaEntrevistaPrivada(
  records,
  id,
  {
    fecha = '',
    modalidad = 'Presencial',
    asistentes = [],
    resultado = 'Apto para Defensa',
    observaciones = '',
    numeroActa = '',
    observacionesPorEscrito = false,
    observacionesEstructurales = '',
    observacionesNoEstructurales = '',
    plazoEntregaAcordado = null,
    rusticosConsignados = null,
    fechaConsignacionRusticos = null,
  },
) {
  const fechaActa = fecha || todayIso()
  return records.map((item) => {
    if (item.id !== id) return item
    const reglas = getReglasNivel(item.nivel)
    const esApto = resultado === 'Apto para Defensa'
    const nextEstado = esApto ? 'Apto para Defensa' : 'Entrevista Privada'
    const fechaLimiteDefensa = esApto
      ? addDaysIso(fechaActa, reglas.diasContinuosDefensaMax)
      : item.plazos.fechaLimiteDefensa

    return normalizeExpedienteInvestigacion({
      ...item,
      estado: nextEstado,
      proyecto: {
        ...item.proyecto,
        rusticosConsignados:
          rusticosConsignados !== null && rusticosConsignados !== undefined
            ? Number(rusticosConsignados)
            : item.proyecto.rusticosConsignados,
        fechaConsignacionRusticos:
          fechaConsignacionRusticos || item.proyecto.fechaConsignacionRusticos,
      },
      entrevistaPrivada: {
        fecha: fechaActa,
        modalidad: observacionesPorEscrito ? 'Por escrito' : modalidad,
        numeroActa,
        asistentes,
        resultado,
        observacionesPorEscrito: Boolean(observacionesPorEscrito),
        observacionesEstructurales,
        observacionesNoEstructurales,
        plazoEntregaAcordado: plazoEntregaAcordado || null,
        observaciones,
      },
      plazos: { ...item.plazos, fechaLimiteDefensa },
    })
  })
}

export function applyProgramarDefensa(
  records,
  id,
  {
    fecha,
    hora = '',
    lugar = '',
    modalidad = 'Presencial',
    duracionEstimadaMin = 35,
    fueraDeCampus = false,
    autorizacionConsejoNucleo = '',
    observaciones = '',
  },
) {
  return records.map((item) => {
    if (item.id !== id) return item
    return normalizeExpedienteInvestigacion({
      ...item,
      estado: 'Defensa Programada',
      defensa: {
        ...(item.defensa ?? {}),
        fecha,
        hora,
        lugar,
        modalidad,
        duracionEstimadaMin: Number(duracionEstimadaMin || 35),
        fueraDeCampus: Boolean(fueraDeCampus),
        autorizacionConsejoNucleo,
        suspendida: false,
        motivoSuspension: '',
        nuevaFechaTentativa: null,
      },
      observaciones: observaciones || item.observaciones,
    })
  })
}

export function applySuspenderDefensa(
  records,
  id,
  { motivo = '', nuevaFechaTentativa = null, observaciones = '' },
) {
  return records.map((item) => {
    if (item.id !== id) return item
    const baseFecha = item.defensa?.fecha || todayIso()
    const fechaSemanaSiguiente = nuevaFechaTentativa || addDaysIso(baseFecha, 7)

    return normalizeExpedienteInvestigacion({
      ...item,
      estado: 'Suspendida / Reprogramada',
      defensa: {
        ...(item.defensa ?? {}),
        fecha: fechaSemanaSiguiente,
        suspendida: true,
        motivoSuspension: motivo,
        nuevaFechaTentativa: fechaSemanaSiguiente,
      },
      observaciones: observaciones || item.observaciones,
    })
  })
}

export function applySustituirMiembroJurado(
  records,
  id,
  { principalId, suplenteId, motivo = 'Inasistencia justificada en acto de defensa' },
) {
  return records.map((item) => {
    if (item.id !== id) return item
    const principalOut = item.jurado.principales.find((m) => m.personalId === principalId)
    const suplenteIn = item.jurado.suplentes.find((m) => m.personalId === suplenteId)
    if (!principalOut || !suplenteIn) return item

    const nombreSaliente = getNombreCompleto(principalOut)
    const nextPrincipales = item.jurado.principales.map((m) =>
      m.personalId === principalId
        ? { ...m, inhibido: true, motivoInhibicion: motivo }
        : m,
    )
    nextPrincipales.push({
      ...suplenteIn,
      rolJurado: principalOut.rolJurado || 'Principal',
      inhibido: false,
      sustituyoA: nombreSaliente,
    })
    const nextSuplentes = item.jurado.suplentes.filter(
      (m) => m.personalId !== suplenteId,
    )
    const registroSustitucion = {
      fecha: todayIso(),
      saliente: nombreSaliente,
      entrante: getNombreCompleto(suplenteIn),
      motivo,
    }

    return normalizeExpedienteInvestigacion({
      ...item,
      jurado: {
        ...item.jurado,
        principales: nextPrincipales,
        suplentes: nextSuplentes,
      },
      defensa: {
        ...(item.defensa ?? {}),
        sustitucionesJurado: [
          ...(item.defensa?.sustitucionesJurado ?? []),
          registroSustitucion,
        ],
      },
    })
  })
}

export function applyEmitirVeredicto(
  records,
  id,
  {
    calificaciones = [],
    menciones = [],
    observaciones = '',
    numeroActa = '',
    fechaVeredicto = '',
    nuevaEntregaTresMeses = false,
    copiasActaEntregadas = false,
    tomoConsignado = false,
    cdConsignado = false,
  },
) {
  const fecha = fechaVeredicto || todayIso()
  return records.map((item) => {
    if (item.id !== id) return item
    const reglas = getReglasNivel(item.nivel)
    const { promedioExacto, notaDefinitiva, notaEnLetras, aprobado } =
      calcularNotaArt110(calificaciones)
    const mencionesValidas = aprobado
      ? menciones.filter((m) =>
          REGLAS_EVALUACION_INVESTIGACION.MENCIONES_OPCIONALES.includes(m),
        )
      : []

    let resultado = 'No Aprobado'
    if (aprobado) {
      resultado =
        mencionesValidas.length > 0 ? 'Aprobado con Mención' : 'Aprobado'
    }

    let nextEstado = 'No Aprobado'
    if (aprobado) {
      nextEstado =
        tomoConsignado && cdConsignado
          ? 'Cerrado / Consignado'
          : 'Aprobado (Pend. Tomo)'
    }

    return normalizeExpedienteInvestigacion({
      ...item,
      estado: nextEstado,
      proyecto: {
        ...item.proyecto,
        tomoFinalConsignado: Boolean(tomoConsignado),
        cdBibliotecaConsignado: Boolean(cdConsignado),
        fechaConsignacionTomo: tomoConsignado ? fecha : null,
      },
      veredicto: {
        resultado,
        calificaciones,
        notaFinal: promedioExacto,
        notaDefinitiva,
        notaEnLetras,
        menciones: mencionesValidas,
        nuevaEntregaTresMeses: !aprobado && Boolean(nuevaEntregaTresMeses),
        numeroActa,
        copiasActaEmitidas: reglas.copiasActa,
        copiasActaEntregadas: Boolean(copiasActaEntregadas),
        fechaVeredicto: fecha,
        observaciones,
      },
      plazos: {
        ...item.plazos,
        fechaLimiteTomoCorregido: aprobado
          ? addDaysIso(fecha, reglas.diasEntregaTomoCorregido)
          : null,
      },
    })
  })
}
