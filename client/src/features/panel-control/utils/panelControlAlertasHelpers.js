import { getNombreCompleto } from '../../../utils/personFormatters'
import {
  INVESTIGACION_PATHS,
  PARTICIPANTES_PATHS,
} from '../../layout/constants/navigation'
import {
  CONDICIONES_PARTICIPANTE_ACTIVO,
  ESTADOS_INVESTIGACION_CERRADOS,
  REGLAS_ALERTAS_NORMATIVAS,
} from '../constants/panelControlConstants'
import { getNivelDePrograma } from './panelControlAggregators'

const CATEGORIA_ORDEN = {
  'Plazos de Investigación': 1,
  'Permanencia e Índice': 2,
  'Asignación Académica': 3,
}

function diffDiasCalendario(fechaIso, referenceDate) {
  const target = new Date(`${fechaIso}T00:00:00`)
  const ref = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
  )
  return Math.round((target.getTime() - ref.getTime()) / (1000 * 60 * 60 * 24))
}

function calcularMesesPermanencia(fechaIngreso, aniosPermitidos, referenceDate) {
  const ingreso = new Date(`${fechaIngreso}T00:00:00`)
  const limite = new Date(ingreso)
  limite.setFullYear(limite.getFullYear() + aniosPermitidos)
  const diffMs = limite.getTime() - referenceDate.getTime()
  return {
    mesesRestantes: Math.round(diffMs / (1000 * 60 * 60 * 24 * 30.4375)),
    fechaLimite: limite.toISOString().slice(0, 10),
  }
}

function crearAlertaPlazo({
  exp,
  sufijo,
  fechaLimite,
  diasRestantes,
  tituloVencida,
  tituloPorVencer,
  plazoTexto,
  rutaDestino,
}) {
  const nombreCompleto = getNombreCompleto(exp.participante)
  const vencida = diasRestantes < 0
  return {
    id: `plazo-${exp.id}-${sufijo}`,
    categoria: 'Plazos de Investigación',
    prioridad: vencida ? 'Alta' : 'Media',
    titulo: vencida ? tituloVencida : tituloPorVencer,
    detalle: vencida
      ? `Expediente ${exp.codigo}: plazo vencido hace ${Math.abs(diasRestantes)} día(s) (${fechaLimite}; límite normativo de ${plazoTexto}).`
      : `Expediente ${exp.codigo}: vence en ${diasRestantes} día(s) (${fechaLimite}; límite normativo de ${plazoTexto}).`,
    cedula: exp.participante?.cedula ?? '—',
    nombreCompleto,
    programa: exp.programa,
    rutaDestino,
  }
}

function collectPlazosAlertas(investigaciones, referenceDate) {
  const alertas = []
  const diasAlerta = REGLAS_ALERTAS_NORMATIVAS.DIAS_ALERTA_PLAZO_INVESTIGACION

  for (const exp of investigaciones) {
    if (ESTADOS_INVESTIGACION_CERRADOS.has(exp.estado)) continue
    const nivel = exp.nivel || getNivelDePrograma(exp.programa)

    if (
      exp.estado === 'Proyecto en Revisión' &&
      exp.plazos?.fechaLimiteRevisionProyecto
    ) {
      const dias = diffDiasCalendario(
        exp.plazos.fechaLimiteRevisionProyecto,
        referenceDate,
      )
      if (dias <= diasAlerta) {
        const plazoTexto =
          REGLAS_ALERTAS_NORMATIVAS.PLAZO_REVISION_TEXTO_POR_NIVEL[nivel] ??
          '15 días hábiles'
        alertas.push(
          crearAlertaPlazo({
            exp,
            sufijo: 'revision',
            fechaLimite: exp.plazos.fechaLimiteRevisionProyecto,
            diasRestantes: dias,
            tituloVencida: 'Revisión de proyecto vencida',
            tituloPorVencer: 'Revisión de proyecto próxima a vencer',
            plazoTexto,
            rutaDestino: INVESTIGACION_PATHS.entrevistasRevisiones,
          }),
        )
      }
    }

    if (
      exp.estado === 'Correcciones de Proyecto' &&
      exp.plazos?.fechaLimiteCorreccionProyecto
    ) {
      const dias = diffDiasCalendario(
        exp.plazos.fechaLimiteCorreccionProyecto,
        referenceDate,
      )
      if (dias <= diasAlerta) {
        alertas.push(
          crearAlertaPlazo({
            exp,
            sufijo: 'correccion',
            fechaLimite: exp.plazos.fechaLimiteCorreccionProyecto,
            diasRestantes: dias,
            tituloVencida: 'Correcciones de proyecto vencidas',
            tituloPorVencer: 'Correcciones de proyecto próximas a vencer',
            plazoTexto: REGLAS_ALERTAS_NORMATIVAS.PLAZO_CORRECCION_TEXTO,
            rutaDestino: INVESTIGACION_PATHS.entrevistasRevisiones,
          }),
        )
      }
    }

    if (
      exp.estado === 'Aprobado (Pend. Tomo)' &&
      exp.plazos?.fechaLimiteTomoCorregido
    ) {
      const dias = diffDiasCalendario(
        exp.plazos.fechaLimiteTomoCorregido,
        referenceDate,
      )
      if (dias <= diasAlerta) {
        alertas.push(
          crearAlertaPlazo({
            exp,
            sufijo: 'tomo',
            fechaLimite: exp.plazos.fechaLimiteTomoCorregido,
            diasRestantes: dias,
            tituloVencida: 'Entrega de tomo corregido vencida',
            tituloPorVencer: 'Entrega de tomo corregido próxima a vencer',
            plazoTexto: REGLAS_ALERTAS_NORMATIVAS.PLAZO_TOMO_CORREGIDO_TEXTO,
            rutaDestino: INVESTIGACION_PATHS.defensasVeredictos,
          }),
        )
      }
    }
  }
  return alertas
}

function collectPermanenciaEIndiceAlertas(participantes, referenceDate) {
  const alertas = []
  for (const part of participantes) {
    const cond = part.condicionAcademica
    if (!CONDICIONES_PARTICIPANTE_ACTIVO.has(cond) && cond !== 'Suspendido') {
      continue
    }
    const nombreCompleto = getNombreCompleto(part)
    const indice = Number(part.trayectoria?.indiceAcademico ?? 0)

    if (
      indice > 0 &&
      indice < REGLAS_ALERTAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA
    ) {
      alertas.push({
        id: `indice-${part.id}`,
        categoria: 'Permanencia e Índice',
        prioridad: 'Alta',
        titulo: 'Índice acumulado por debajo del mínimo reglamentario',
        detalle: `Índice actual de ${indice.toFixed(2).replace('.', ',')} puntos frente al mínimo exigido de 14,50 puntos.`,
        cedula: part.cedula ?? '—',
        nombreCompleto,
        programa: part.programa,
        rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
      })
    }

    if (!part.fechaIngreso) continue
    const nivel = getNivelDePrograma(part.programa)
    const baseAnios =
      REGLAS_ALERTAS_NORMATIVAS.PERMANENCIA_ANIOS_POR_NIVEL[nivel] ?? 4
    const prorroga = Number(part.trayectoria?.prorrogaAprobadaAnios ?? 0)
    const aniosPermitidos = baseAnios + prorroga
    const { mesesRestantes, fechaLimite } = calcularMesesPermanencia(
      part.fechaIngreso,
      aniosPermitidos,
      referenceDate,
    )

    if (mesesRestantes < 0) {
      alertas.push({
        id: `permanencia-${part.id}`,
        categoria: 'Permanencia e Índice',
        prioridad: 'Alta',
        titulo: 'Tiempo máximo de permanencia vencido',
        detalle: `Superó el límite máximo de ${aniosPermitidos} años (fecha límite ${fechaLimite}).`,
        cedula: part.cedula ?? '—',
        nombreCompleto,
        programa: part.programa,
        rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
      })
    } else if (
      mesesRestantes <= REGLAS_ALERTAS_NORMATIVAS.MESES_ALERTA_PERMANENCIA
    ) {
      alertas.push({
        id: `permanencia-${part.id}`,
        categoria: 'Permanencia e Índice',
        prioridad: 'Media',
        titulo: 'Permanencia próxima al límite máximo',
        detalle: `Restan ${mesesRestantes} mes(es) del límite máximo de ${aniosPermitidos} años (vence el ${fechaLimite}).`,
        cedula: part.cedula ?? '—',
        nombreCompleto,
        programa: part.programa,
        rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
      })
    }
  }
  return alertas
}

function collectAsignacionAlertas(investigaciones) {
  const alertas = []
  for (const exp of investigaciones) {
    if (ESTADOS_INVESTIGACION_CERRADOS.has(exp.estado)) continue
    const nombreCompleto = getNombreCompleto(exp.participante)
    const tieneTutor = Boolean(
      exp.tutor?.personalId || String(exp.tutor?.nombres ?? '').trim(),
    )

    if (!tieneTutor) {
      alertas.push({
        id: `tutor-${exp.id}`,
        categoria: 'Asignación Académica',
        prioridad: 'Alta',
        titulo: 'Investigación sin tutor asignado',
        detalle: `Expediente ${exp.codigo} en estado "${exp.estado}" sin tutor formal registrado.`,
        cedula: exp.participante?.cedula ?? '—',
        nombreCompleto,
        programa: exp.programa,
        rutaDestino: INVESTIGACION_PATHS.proyectosLineas,
      })
    }

    const nivel = exp.nivel || getNivelDePrograma(exp.programa)
    if (
      nivel === 'Doctorado' &&
      (exp.fase === 'revisiones' || exp.fase === 'defensas')
    ) {
      const principales = exp.jurado?.principales ?? []
      const externosActivos = principales.filter(
        (m) => !m.inhibido && m.procedencia === 'Externo',
      ).length
      if (externosActivos === 0) {
        alertas.push({
          id: `jurado-ext-${exp.id}`,
          categoria: 'Asignación Académica',
          prioridad: 'Alta',
          titulo: 'Tesis doctoral sin miembro externo en el jurado',
          detalle: `Expediente ${exp.codigo} (${exp.estado}): en Doctorado se exige al menos un miembro principal externo en el jurado.`,
          cedula: exp.participante?.cedula ?? '—',
          nombreCompleto,
          programa: exp.programa,
          rutaDestino: INVESTIGACION_PATHS.entrevistasRevisiones,
        })
      }
    }
  }
  return alertas
}

export function buildAlertasNormativas(
  { participantes = [], investigaciones = [] } = {},
  referenceDate = new Date(),
) {
  const alertas = [
    ...collectPlazosAlertas(investigaciones, referenceDate),
    ...collectPermanenciaEIndiceAlertas(participantes, referenceDate),
    ...collectAsignacionAlertas(investigaciones),
  ]

  return alertas.sort((a, b) => {
    if (a.prioridad !== b.prioridad) return a.prioridad === 'Alta' ? -1 : 1
    const catDiff =
      (CATEGORIA_ORDEN[a.categoria] ?? 9) - (CATEGORIA_ORDEN[b.categoria] ?? 9)
    if (catDiff !== 0) return catDiff
    return a.nombreCompleto.localeCompare(b.nombreCompleto, 'es')
  })
}
