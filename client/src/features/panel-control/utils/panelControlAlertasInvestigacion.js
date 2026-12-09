import { getNombreCompleto } from '../../../utils/personFormatters'
import {
  INVESTIGACION_PATHS,
  PERSONAL_ACADEMICO_PATHS,
} from '../../layout/constants/navigation'
import {
  ESTADOS_INVESTIGACION_CERRADOS,
  UMBRALES_NORMATIVOS,
} from '../constants/panelControlConstants'
import { buildRutaConPrograma } from './panelControlNavigation'

export function diffDiasCalendario(fechaIso, referenceDate) {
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
  plazoTexto,
  rutaDestino,
}) {
  const vencida = dias < 0
  return {
    id: `plazo-${exp.id}-${sufijo}`,
    tabId: 'plazos',
    critica: vencida,
    titulo: vencida ? tituloVencida : tituloProxima,
    participanteNombre: getNombreCompleto(exp.participante),
    detalle: vencida
      ? `Vencido hace ${Math.abs(dias)} día(s) (${fechaLimite}) · Plazo de ${plazoTexto}`
      : `Vence en ${dias} día(s) (${fechaLimite}) · Plazo de ${plazoTexto}`,
    rutaDestino,
  }
}

export function collectPlazosPrograma(
  investigaciones,
  referenceDate,
  getNivelDePrograma,
) {
  const alertas = []
  const aviso = UMBRALES_NORMATIVOS.DIAS_AVISO_PROXIMO_VENCIMIENTO

  for (const exp of investigaciones) {
    if (ESTADOS_INVESTIGACION_CERRADOS.has(exp.estado)) continue
    const nivel = exp.nivel || getNivelDePrograma(exp.programa)
    const buscar = exp.participante?.cedula || exp.codigo || ''

    if (
      exp.estado === 'Proyecto en Revisión' &&
      exp.plazos?.fechaLimiteRevisionProyecto
    ) {
      const dias = diffDiasCalendario(
        exp.plazos.fechaLimiteRevisionProyecto,
        referenceDate,
      )
      if (dias <= aviso) {
        const plazoTexto =
          nivel === 'Doctorado'
            ? `${UMBRALES_NORMATIVOS.DIAS_HABILES_REVISION_DOCTORADO} días hábiles`
            : `${UMBRALES_NORMATIVOS.DIAS_HABILES_REVISION_MAESTRIA} días hábiles`
        alertas.push(
          crearPlazoAlerta({
            exp,
            sufijo: 'revision',
            fechaLimite: exp.plazos.fechaLimiteRevisionProyecto,
            dias,
            tituloVencida: 'Revisión de proyecto vencida',
            tituloProxima: 'Revisión de proyecto próxima a vencer',
            plazoTexto,
            rutaDestino: buildRutaConPrograma(
              INVESTIGACION_PATHS.entrevistasRevisiones,
              null,
              { tab: 'revision', buscar },
            ),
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
      if (dias <= aviso) {
        alertas.push(
          crearPlazoAlerta({
            exp,
            sufijo: 'correccion',
            fechaLimite: exp.plazos.fechaLimiteCorreccionProyecto,
            dias,
            tituloVencida: 'Correcciones de proyecto vencidas',
            tituloProxima: 'Correcciones de proyecto próximas a vencer',
            plazoTexto: `${UMBRALES_NORMATIVOS.DIAS_HABILES_CORRECCION_PROYECTO} días hábiles`,
            rutaDestino: buildRutaConPrograma(
              INVESTIGACION_PATHS.entrevistasRevisiones,
              null,
              { tab: 'revision', buscar },
            ),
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
      if (dias <= aviso) {
        alertas.push(
          crearPlazoAlerta({
            exp,
            sufijo: 'tomo',
            fechaLimite: exp.plazos.fechaLimiteTomoCorregido,
            dias,
            tituloVencida: 'Entrega de tomo corregido vencida',
            tituloProxima: 'Entrega de tomo corregido próxima a vencer',
            plazoTexto: `${UMBRALES_NORMATIVOS.DIAS_ENTREGA_TOMO_CORREGIDO} días`,
            rutaDestino: buildRutaConPrograma(
              INVESTIGACION_PATHS.defensasVeredictos,
              null,
              { estado: 'Aprobado', buscar },
            ),
          }),
        )
      }
    }

    if (exp.estado === 'Suspendida / Reprogramada') {
      alertas.push({
        id: `reprog-${exp.id}`,
        tabId: 'plazos',
        critica: false,
        titulo: 'Defensa suspendida pendiente de reprogramación',
        participanteNombre: getNombreCompleto(exp.participante),
        detalle: exp.defensa?.nuevaFechaTentativa
          ? `Fecha tentativa ${exp.defensa.nuevaFechaTentativa}`
          : 'Sin nueva fecha asignada',
        rutaDestino: buildRutaConPrograma(
          INVESTIGACION_PATHS.defensasVeredictos,
          null,
          { estado: 'Defensa Programada', buscar },
        ),
      })
    }
  }
  return alertas
}

export function collectTutoriaJuradoPrograma(
  investigaciones,
  personalAcademico,
  getNivelDePrograma,
) {
  const alertas = []
  for (const exp of investigaciones) {
    if (ESTADOS_INVESTIGACION_CERRADOS.has(exp.estado)) continue
    const nombre = getNombreCompleto(exp.participante)
    const buscar = exp.participante?.cedula || exp.codigo || ''
    const nivel = exp.nivel || getNivelDePrograma(exp.programa)
    const tieneTutor = Boolean(
      exp.tutor?.personalId || String(exp.tutor?.nombres ?? '').trim(),
    )

    if (!tieneTutor) {
      alertas.push({
        id: `sin-tutor-${exp.id}`,
        tabId: 'tutoria',
        critica: true,
        titulo: 'Trabajo sin tutor asignado',
        participanteNombre: nombre,
        detalle: `${exp.codigo} · ${exp.estado}`,
        rutaDestino: buildRutaConPrograma(
          INVESTIGACION_PATHS.proyectosLineas,
          null,
          { etapa: 'Proyecto', buscar },
        ),
      })
    }

    const principales = exp.jurado?.principales ?? []
    if (
      (exp.estado === 'Proyecto Consignado' ||
        exp.estado === 'Jurado por Designar') &&
      principales.length === 0
    ) {
      alertas.push({
        id: `sin-jurado-${exp.id}`,
        tabId: 'tutoria',
        critica: false,
        titulo: 'Proyecto pendiente por designación de jurado',
        participanteNombre: nombre,
        detalle: `${exp.codigo} · ${exp.estado}`,
        rutaDestino:
          exp.fase === 'proyectos'
            ? buildRutaConPrograma(INVESTIGACION_PATHS.proyectosLineas, null, {
                etapa: 'Proyecto',
                buscar,
              })
            : buildRutaConPrograma(
                INVESTIGACION_PATHS.entrevistasRevisiones,
                null,
                { tab: 'jurado', buscar },
              ),
      })
    }

    const externos = principales.filter(
      (m) => !m.inhibido && m.procedencia === 'Externo',
    ).length
    if (nivel === 'Doctorado' && principales.length > 0 && externos === 0) {
      alertas.push({
        id: `sin-externo-${exp.id}`,
        tabId: 'tutoria',
        critica: true,
        titulo: 'Tesis doctoral sin miembro externo en el jurado',
        participanteNombre: nombre,
        detalle: `${exp.codigo} · Requiere mínimo un miembro principal externo`,
        rutaDestino: buildRutaConPrograma(
          INVESTIGACION_PATHS.entrevistasRevisiones,
          null,
          { buscar },
        ),
      })
    }
  }

  for (const person of personalAcademico) {
    if (person.procedencia !== 'Externo' || !person.disponible) continue
    const rec = person.recaudosExterno ?? {}
    const incompleto =
      !rec.fondoNegroTitulo ||
      !rec.sintesisCurricular ||
      !rec.copiaCedula ||
      !rec.declaracionNoParentesco
    if (incompleto) {
      const buscar = person.cedula || getNombreCompleto(person)
      alertas.push({
        id: `doc-ext-${person.id}`,
        tabId: 'tutoria',
        critica: false,
        titulo: 'Docente externo con recaudos incompletos',
        participanteNombre: getNombreCompleto(person),
        detalle: 'Pendiente consignación de recaudos externos',
        omitPrograma: true,
        rutaDestino: buildRutaConPrograma(
          PERSONAL_ACADEMICO_PATHS.directorio,
          null,
          { buscar },
        ),
      })
    }
  }
  return alertas
}
