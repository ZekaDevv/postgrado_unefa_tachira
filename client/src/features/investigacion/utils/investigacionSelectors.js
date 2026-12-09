import { getNombreCompleto } from '../../../utils/personFormatters'
import { matchesSearchQuery } from '../../../utils/search'
import {
  FASES_INVESTIGACION,
  JERARQUIA_GRADOS_ACADEMICOS,
  PROGRAMAS_INVESTIGACION,
  REGLAS_EVALUACION_INVESTIGACION,
  REGLAS_POR_NIVEL,
} from '../constants/investigacionConstants'

const PLAZOS_MONITOREADOS = [
  { key: 'fechaLimiteRevisionProyecto', label: 'Revisión de proyecto por jurado', estadosActivos: ['Proyecto en Revisión'] },
  { key: 'fechaLimiteCorreccionProyecto', label: 'Entrega de correcciones de proyecto', estadosActivos: ['Correcciones de Proyecto'] },
  { key: 'fechaLimiteEntregaRusticos', label: 'Consignación de rústicos', estadosActivos: ['Rústico en Revisión'] },
  { key: 'fechaLimiteDefensa', label: 'Realización de defensa pública', estadosActivos: ['Entrevista Privada', 'Apto para Defensa', 'Defensa Programada', 'Suspendida / Reprogramada'] },
  { key: 'fechaLimiteTomoCorregido', label: 'Entrega de tomo final y CD', estadosActivos: ['Aprobado (Pend. Tomo)'] },
]

export function getProgramaInvestigacionConfig(nombrePrograma) {
  return PROGRAMAS_INVESTIGACION.find((p) => p.nombre === nombrePrograma) ?? PROGRAMAS_INVESTIGACION[0]
}

export function getReglasNivel(nivel) {
  return REGLAS_POR_NIVEL[nivel] ?? REGLAS_POR_NIVEL.Maestría
}

export function getFasePorEstado(estado) {
  const fase = FASES_INVESTIGACION.find((item) => item.estados.includes(estado))
  return fase ? fase.id : 'proyectos'
}

const NUMEROS_LETRAS_ESCALA = [
  'Cero', 'Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez',
  'Once', 'Doce', 'Trece', 'Catorce', 'Quince', 'Dieciséis', 'Diecisiete', 'Dieciocho', 'Diecinueve', 'Veinte',
]

export function numeroALetrasCalificacion(notaEntera) {
  const n = Math.max(0, Math.min(20, Math.round(Number(notaEntera) || 0)))
  const palabra = NUMEROS_LETRAS_ESCALA[n] ?? 'Cero'
  return n === 1 ? `${palabra} punto` : `${palabra} puntos`
}

export function calcularNotaArt110(calificaciones = []) {
  const validas = calificaciones
    .map((item) => Number(item?.nota))
    .filter((nota) => !Number.isNaN(nota) && nota >= 0 && nota <= 20)

  if (validas.length === 0) {
    return {
      promedioExacto: null,
      notaDefinitiva: null,
      notaEnLetras: '',
      aprobado: false,
      totalEvaluadores: 0,
      notaMinima: REGLAS_EVALUACION_INVESTIGACION.NOTA_MINIMA_APROBATORIA,
    }
  }

  const promedioExacto = Number((validas.reduce((acc, nota) => acc + nota, 0) / validas.length).toFixed(2))
  const notaDefinitiva = Math.round(promedioExacto)
  return {
    promedioExacto,
    notaDefinitiva,
    notaEnLetras: numeroALetrasCalificacion(notaDefinitiva),
    aprobado: notaDefinitiva >= REGLAS_EVALUACION_INVESTIGACION.NOTA_MINIMA_APROBATORIA,
    totalEvaluadores: validas.length,
    notaMinima: REGLAS_EVALUACION_INVESTIGACION.NOTA_MINIMA_APROBATORIA,
  }
}

export function calcularPromedioJurado(calificaciones = []) {
  const validas = calificaciones
    .map((item) => Number(item?.nota))
    .filter((nota) => !Number.isNaN(nota) && nota >= 0)

  if (validas.length === 0) {
    return {
      promedio: null,
      totalEvaluadores: 0,
      aprobado: false,
      notaMinima: REGLAS_EVALUACION_INVESTIGACION.NOTA_MINIMA_APROBATORIA,
    }
  }

  const promedio = Number((validas.reduce((acc, nota) => acc + nota, 0) / validas.length).toFixed(2))
  return {
    promedio,
    totalEvaluadores: validas.length,
    aprobado: promedio >= REGLAS_EVALUACION_INVESTIGACION.NOTA_MINIMA_APROBATORIA,
    notaMinima: REGLAS_EVALUACION_INVESTIGACION.NOTA_MINIMA_APROBATORIA,
  }
}

export function validarGradoTutor(gradoTutor, nombrePrograma) {
  const programaCfg = getProgramaInvestigacionConfig(nombrePrograma)
  const gradoMinimo = programaCfg.reglas.gradoMinimoTutor
  const nivelTutor = JERARQUIA_GRADOS_ACADEMICOS[gradoTutor] ?? 0
  const nivelRequerido = JERARQUIA_GRADOS_ACADEMICOS[gradoMinimo] ?? 2

  if (!gradoTutor) {
    return { valido: false, gradoMinimoRequerido: gradoMinimo, motivo: 'Debes indicar el grado académico del tutor.' }
  }
  if (nivelTutor < nivelRequerido) {
    return {
      valido: false,
      gradoMinimoRequerido: gradoMinimo,
      motivo: `Para ${programaCfg.nivel}, el tutor debe poseer al menos grado de ${gradoMinimo}.`,
    }
  }
  return { valido: true, gradoMinimoRequerido: gradoMinimo, motivo: '' }
}

export function validarComposicionJurado(expediente) {
  if (!expediente) {
    return {
      valido: false,
      errores: ['Expediente no disponible.'],
      advertencias: [],
      resumen: { principalesActivos: 0, principalesRequeridos: 0, suplentesActivos: 0, suplentesRequeridos: 0, externosActivos: 0, externosRequeridos: 0, inhibidos: 0 },
    }
  }

  const reglas = getReglasNivel(expediente.nivel)
  const errores = []
  const advertencias = []
  const principales = expediente.jurado?.principales ?? []
  const suplentes = expediente.jurado?.suplentes ?? []
  const principalesActivos = principales.filter((m) => !m.inhibido)
  const suplentesActivos = suplentes.filter((m) => !m.inhibido)
  const inhibidos = [...principales, ...suplentes].filter((m) => m.inhibido)

  if (!expediente.tutor?.personalId && !expediente.tutor?.nombres) {
    errores.push('Falta tutor asignado (miembro nato del jurado).')
  }
  if (principalesActivos.length < reglas.jurado.principales) {
    errores.push(`Se requieren ${reglas.jurado.principales} miembros principales activos (actuales: ${principalesActivos.length}).`)
  }
  if (suplentesActivos.length < reglas.jurado.suplentes) {
    advertencias.push(`Se recomienda contar con ${reglas.jurado.suplentes} suplentes activos (actuales: ${suplentesActivos.length}).`)
  }

  const externosActivos = principalesActivos.filter((m) => m.procedencia === 'Externo').length
  if (externosActivos < reglas.jurado.minimoExternos) {
    errores.push(`En ${expediente.nivel} es obligatorio incluir al menos ${reglas.jurado.minimoExternos} miembro principal externo.`)
  }

  const idsVistos = new Set(expediente.tutor?.personalId ? [expediente.tutor.personalId] : [])
  const duplicados = []
  for (const miembro of [...principalesActivos, ...suplentesActivos]) {
    if (!miembro.personalId) continue
    if (idsVistos.has(miembro.personalId)) duplicados.push(getNombreCompleto(miembro))
    idsVistos.add(miembro.personalId)
  }
  if (duplicados.length > 0) {
    errores.push(`Miembros repetidos entre tutor/principales/suplentes: ${duplicados.join(', ')}.`)
  }
  if (inhibidos.length > 0) {
    advertencias.push(`${inhibidos.length} miembro(s) con inhibición formal registrada.`)
  }

  return {
    valido: errores.length === 0,
    errores,
    advertencias,
    resumen: {
      principalesActivos: principalesActivos.length,
      principalesRequeridos: reglas.jurado.principales,
      suplentesActivos: suplentesActivos.length,
      suplentesRequeridos: reglas.jurado.suplentes,
      externosActivos,
      externosRequeridos: reglas.jurado.minimoExternos,
      inhibidos: inhibidos.length,
    },
  }
}

function diffDiasCalendario(fechaIso, referenceDate) {
  const target = new Date(`${fechaIso}T00:00:00`)
  const ref = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate())
  return Math.round((target.getTime() - ref.getTime()) / (1000 * 60 * 60 * 24))
}

export function getAlertasPlazosExpediente(expediente, referenceDate = new Date()) {
  if (!expediente) return []
  const alertas = []
  const diasAlerta = REGLAS_EVALUACION_INVESTIGACION.DIAS_ALERTA_PROXIMO_VENCIMIENTO

  for (const cfg of PLAZOS_MONITOREADOS) {
    if (!cfg.estadosActivos.includes(expediente.estado)) continue
    const fechaLimite = expediente.plazos?.[cfg.key]
    if (!fechaLimite) continue

    const diasRestantes = diffDiasCalendario(fechaLimite, referenceDate)
    if (diasRestantes < 0) {
      alertas.push({
        nivel: 'danger',
        tipo: cfg.key,
        fechaLimite,
        diasRestantes,
        mensaje: `${cfg.label} vencida hace ${Math.abs(diasRestantes)} día(s) (${fechaLimite}).`,
      })
    } else if (diasRestantes <= diasAlerta) {
      alertas.push({
        nivel: 'warning',
        tipo: cfg.key,
        fechaLimite,
        diasRestantes,
        mensaje: `${cfg.label} vence en ${diasRestantes} día(s) (${fechaLimite}).`,
      })
    }
  }
  return alertas
}

export function filterExpedientesPorFase(expedientes, fase) {
  if (!fase) return expedientes
  return expedientes.filter((exp) => exp.fase === fase)
}

export function isInvestigacionDefensaProgramada(exp) {
  return (
    exp?.estado === 'Defensa Programada' ||
    exp?.estado === 'Suspendida / Reprogramada'
  )
}

export function isInvestigacionAprobada(exp) {
  return (
    exp?.estado === 'Aprobado (Pend. Tomo)' ||
    exp?.estado === 'Cerrado / Consignado' ||
    exp?.veredicto?.resultado === 'Aprobado' ||
    exp?.veredicto?.resultado === 'Aprobado con Mención'
  )
}

export function filterExpedientes(
  expedientes,
  { fase = '', searchQuery = '', programaFilter = '', estadoFilter = '', soloAlertas = false } = {},
) {
  return expedientes.filter((exp) => {
    if (fase && exp.fase !== fase) return false
    if (programaFilter && exp.programa !== programaFilter) return false
    if (estadoFilter && exp.estado !== estadoFilter) return false
    if (soloAlertas && getAlertasPlazosExpediente(exp).length === 0) return false

    return matchesSearchQuery(searchQuery, exp.participante, [
      exp.codigo,
      exp.participante?.expediente,
      exp.titulo,
      exp.lineaInvestigacion,
      exp.programa,
      getNombreCompleto(exp.tutor),
    ])
  })
}

export function computeInvestigacionStats(expedientes = [], bancoTemas = []) {
  let proyectos = 0
  let revisiones = 0
  let defensas = 0
  let conAlertas = 0
  let plazosVencidos = 0
  let defensasProgramadas = 0
  let pendientesTomo = 0
  let cerrados = 0

  for (const exp of expedientes) {
    if (exp.fase === 'proyectos') proyectos += 1
    if (exp.fase === 'revisiones') revisiones += 1
    if (exp.fase === 'defensas') defensas += 1

    const alertas = getAlertasPlazosExpediente(exp)
    if (alertas.length > 0) conAlertas += 1
    if (alertas.some((a) => a.nivel === 'danger')) plazosVencidos += 1
    if (exp.estado === 'Defensa Programada') defensasProgramadas += 1
    if (exp.estado === 'Aprobado (Pend. Tomo)') pendientesTomo += 1
    if (exp.estado === 'Cerrado / Consignado') cerrados += 1
  }

  return {
    total: expedientes.length,
    proyectos,
    revisiones,
    defensas,
    conAlertas,
    plazosVencidos,
    defensasProgramadas,
    pendientesTomo,
    cerrados,
    totalTemas: bancoTemas.length,
    temasDisponibles: bancoTemas.filter((t) => t.disponible).length,
  }
}
