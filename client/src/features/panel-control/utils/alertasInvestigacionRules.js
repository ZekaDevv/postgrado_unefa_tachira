import { getNombreCompleto } from '../../../utils/personFormatters'
import { INVESTIGACION_PATHS } from '../../layout/constants/navigation'
import {
  ESTADOS_INVESTIGACION_CERRADOS,
  PROGRAMAS_POSTGRADO_CATALOGO,
  UMBRALES_NORMATIVOS,
} from '../constants/panelControlConstants'

function getNivelPrograma(nombrePrograma) {
  const found = PROGRAMAS_POSTGRADO_CATALOGO.find(
    (p) => p.nombre === nombrePrograma,
  )
  if (found) return found.nivel
  return typeof nombrePrograma === 'string' &&
    nombrePrograma.startsWith('Doctorado')
    ? 'Doctorado'
    : 'Maestría'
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

function crearPlazoAlerta({
  exp,
  sufijo,
  fechaLimite,
  dias,
  tituloVencida,
  tituloProxima,
  referenciaNormativa,
  rutaDestino,
}) {
  const vencido = dias < 0
  return {
    id: `plazo-${exp.id}-${sufijo}`,
    severidadBase: vencido ? 'critica' : 'preventiva',
    categoria: 'Plazos de Investigación',
    titulo: vencido ? tituloVencida : tituloProxima,
    detalle: `Expediente ${exp.codigo}: ${exp.titulo}`,
    referenciaNormativa,
    contadorTexto: vencido
      ? `Vencido hace ${Math.abs(dias)} día(s) · ${fechaLimite}`
      : `Restan ${dias} día(s) · ${fechaLimite}`,
    cedula: exp.participante?.cedula ?? '—',
    nombreCompleto: getNombreCompleto(exp.participante),
    programa: exp.programa,
    rutaDestino,
  }
}

export function recolectarAlertasInvestigacion(
  investigaciones,
  referenceDate,
) {
  const alertas = []
  const avisoDias = UMBRALES_NORMATIVOS.DIAS_AVISO_PROXIMO_VENCIMIENTO

  for (const exp of investigaciones) {
    if (ESTADOS_INVESTIGACION_CERRADOS.has(exp.estado)) continue
    const nivel = exp.nivel || getNivelPrograma(exp.programa)
    const nombre = getNombreCompleto(exp.participante)
    const cedula = exp.participante?.cedula ?? '—'

    if (
      exp.estado === 'Proyecto en Revisión' &&
      exp.plazos?.fechaLimiteRevisionProyecto
    ) {
      const dias = diffDiasCalendario(
        exp.plazos.fechaLimiteRevisionProyecto,
        referenceDate,
      )
      if (dias <= avisoDias) {
        const diasHabiles =
          nivel === 'Doctorado'
            ? UMBRALES_NORMATIVOS.DIAS_HABILES_REVISION_DOCTORADO
            : UMBRALES_NORMATIVOS.DIAS_HABILES_REVISION_MAESTRIA
        alertas.push(
          crearPlazoAlerta({
            exp,
            sufijo: 'revision',
            fechaLimite: exp.plazos.fechaLimiteRevisionProyecto,
            dias,
            tituloVencida: 'Revisión de proyecto vencida',
            tituloProxima: 'Revisión de proyecto por vencer',
            referenciaNormativa: `Normativa 2015 · Plazo de ${diasHabiles} días hábiles (${nivel})`,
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
      if (dias <= avisoDias) {
        alertas.push(
          crearPlazoAlerta({
            exp,
            sufijo: 'correccion',
            fechaLimite: exp.plazos.fechaLimiteCorreccionProyecto,
            dias,
            tituloVencida: 'Correcciones de proyecto vencidas',
            tituloProxima: 'Correcciones de proyecto por vencer',
            referenciaNormativa: `Normativa 2015 · Plazo de ${UMBRALES_NORMATIVOS.DIAS_HABILES_CORRECCION_PROYECTO} días hábiles`,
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
      if (dias <= avisoDias) {
        alertas.push(
          crearPlazoAlerta({
            exp,
            sufijo: 'tomo',
            fechaLimite: exp.plazos.fechaLimiteTomoCorregido,
            dias,
            tituloVencida: 'Entrega de tomo corregido vencida',
            tituloProxima: 'Entrega de tomo corregido por vencer',
            referenciaNormativa: `Normativa 2015 · Plazo de ${UMBRALES_NORMATIVOS.DIAS_ENTREGA_TOMO_CORREGIDO} días post-defensa`,
            rutaDestino: INVESTIGACION_PATHS.defensasVeredictos,
          }),
        )
      }
    }

    if (!exp.tutor?.personalId && !String(exp.tutor?.nombres ?? '').trim()) {
      alertas.push({
        id: `sin-tutor-${exp.id}`,
        severidadBase: 'critica',
        categoria: 'Asignación Académica',
        titulo: 'Investigación sin tutor asignado',
        detalle: `Expediente ${exp.codigo} en estado "${exp.estado}" requiere tutor.`,
        referenciaNormativa: 'Reglamento 2022 · Tutor obligatorio',
        contadorTexto: 'Sin tutor designado',
        cedula,
        nombreCompleto: nombre,
        programa: exp.programa,
        rutaDestino: INVESTIGACION_PATHS.proyectosLineas,
      })
    }

    const principales = exp.jurado?.principales ?? []
    const externosActivos = principales.filter(
      (m) => !m.inhibido && m.procedencia === 'Externo',
    ).length
    if (
      nivel === 'Doctorado' &&
      (exp.fase === 'revisiones' || exp.fase === 'defensas') &&
      principales.length > 0 &&
      externosActivos === 0
    ) {
      alertas.push({
        id: `sin-externo-${exp.id}`,
        severidadBase: 'critica',
        categoria: 'Composición de Jurado',
        titulo: 'Tesis doctoral sin miembro externo en jurado',
        detalle: `Expediente ${exp.codigo} (${exp.estado}) requiere al menos un miembro principal externo.`,
        referenciaNormativa: 'Normativa 2015 · Jurado Doctoral (mín. 1 externo)',
        contadorTexto: '0 miembros externos',
        cedula,
        nombreCompleto: nombre,
        programa: exp.programa,
        rutaDestino: INVESTIGACION_PATHS.entrevistasRevisiones,
      })
    }

    if (
      (exp.estado === 'Proyecto Consignado' ||
        exp.estado === 'Jurado por Designar') &&
      principales.length === 0
    ) {
      alertas.push({
        id: `pend-jurado-${exp.id}`,
        severidadBase: 'tramite',
        categoria: 'Trámite de Jurado',
        titulo: 'Proyecto consignado sin jurado designado',
        detalle: `Expediente ${exp.codigo} listo para designación de jurado evaluador.`,
        referenciaNormativa: `Normativa 2015 · Designación de Jurado (${nivel})`,
        contadorTexto: exp.estado,
        cedula,
        nombreCompleto: nombre,
        programa: exp.programa,
        rutaDestino: INVESTIGACION_PATHS.entrevistasRevisiones,
      })
    }

    if (exp.estado === 'Propuesta en Comité') {
      alertas.push({
        id: `comite-${exp.id}`,
        severidadBase: 'tramite',
        categoria: 'Comité Académico',
        titulo: 'Propuesta de tema en espera de aval',
        detalle: `Expediente ${exp.codigo}: ${exp.titulo}`,
        referenciaNormativa: 'Reglamento 2022 · Aprobación de Tema',
        contadorTexto: 'Pendiente de Comité',
        cedula,
        nombreCompleto: nombre,
        programa: exp.programa,
        rutaDestino: INVESTIGACION_PATHS.proyectosLineas,
      })
    }

    if (exp.estado === 'Suspendida / Reprogramada') {
      alertas.push({
        id: `reprog-${exp.id}`,
        severidadBase: 'preventiva',
        categoria: 'Defensas Públicas',
        titulo: 'Defensa suspendida pendiente de reprogramación',
        detalle: `Expediente ${exp.codigo}: ${exp.defensa?.motivoSuspension || 'Requiere nueva fecha de acto público.'}`,
        referenciaNormativa: 'Normativa 2015 · Acto de Defensa Pública',
        contadorTexto: exp.defensa?.nuevaFechaTentativa
          ? `Tentativa: ${exp.defensa.nuevaFechaTentativa}`
          : 'Por reprogramar',
        cedula,
        nombreCompleto: nombre,
        programa: exp.programa,
        rutaDestino: INVESTIGACION_PATHS.defensasVeredictos,
      })
    }
  }
  return alertas
}
