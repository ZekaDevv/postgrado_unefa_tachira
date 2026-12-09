import { getNombreCompleto } from '../../../utils/personFormatters'
import {
  isInvestigacionAprobada,
  isInvestigacionDefensaProgramada,
} from '../../investigacion/utils/investigacionSelectors'
import { INVESTIGACION_PATHS } from '../../layout/constants/navigation'
import {
  hasAlertaSituacionAcademica,
  isCursanteSeguimientoAcademico,
  isParticipanteActivo,
} from '../../participantes/utils/participantesSituacion'
import { isTutorDisponibleEnPrograma } from '../../personal-academico/utils/personalAcademicoSelectors'
import {
  ESTADOS_INVESTIGACION_CERRADOS,
  PROGRAMAS_POSTGRADO,
} from '../constants/panelControlConstants'
import { computeAlertasPorPrograma } from './panelControlAlertas'
import { buscarEnPrograma } from './panelControlBusqueda'
import { buildRutaConPrograma } from './panelControlNavigation'

export { buscarEnPrograma, computeAlertasPorPrograma }

export function filterProgramaData(
  { participantes = [], personalAcademico = [], investigaciones = [] } = {},
  programaSeleccionado,
) {
  if (!programaSeleccionado) {
    return { participantes: [], personalAcademico: [], investigaciones: [] }
  }
  return {
    participantes: participantes.filter(
      (p) => p.programa === programaSeleccionado,
    ),
    personalAcademico: personalAcademico.filter(
      (p) =>
        Array.isArray(p.programas) && p.programas.includes(programaSeleccionado),
    ),
    investigaciones: investigaciones.filter(
      (e) => e.programa === programaSeleccionado,
    ),
  }
}

export function buildProgramasSelectorCards({ participantes = [] } = {}) {
  return PROGRAMAS_POSTGRADO.map((prog) => {
    const participantesActivos = participantes.filter(
      (p) => p.programa === prog.nombre && isParticipanteActivo(p),
    ).length
    return { ...prog, participantesActivos }
  })
}

export function computeMetricasPrograma(data, programaSeleccionado) {
  const { participantes, personalAcademico, investigaciones } =
    filterProgramaData(data, programaSeleccionado)

  const participantesActivos = participantes.filter(isParticipanteActivo).length

  const indices = participantes
    .filter(
      (p) =>
        p.condicionAcademica !== 'Aspirante' &&
        p.condicionAcademica !== 'Retirado',
    )
    .map((p) => Number(p.trayectoria?.indiceAcademico ?? 0))
    .filter((v) => v > 0)

  const indicePromedio =
    indices.length > 0
      ? (indices.reduce((a, b) => a + b, 0) / indices.length)
          .toFixed(2)
          .replace('.', ',')
      : '—'

  const tutoresDisponibles = personalAcademico.filter((p) =>
    isTutorDisponibleEnPrograma(p, programaSeleccionado),
  ).length

  return {
    participantesActivos,
    indicePromedio,
    tutoresDisponibles,
    trabajosInvestigacion: investigaciones.length,
  }
}

export function computeAvanceInvestigacionesPrograma(
  investigaciones = [],
  programaSeleccionado,
) {
  const list = investigaciones.filter(
    (e) => e.programa === programaSeleccionado,
  )

  const proyecto = list.filter((e) => e.fase === 'proyectos').length
  const revisionEntrevista = list.filter((e) => e.fase === 'revisiones').length
  const defensaProgramada = list.filter(isInvestigacionDefensaProgramada).length
  const aprobados = list.filter(isInvestigacionAprobada).length

  const maxValor = Math.max(
    1,
    proyecto,
    revisionEntrevista,
    defensaProgramada,
    aprobados,
  )

  return [
    {
      id: 'proyecto',
      label: 'Proyecto',
      cantidad: proyecto,
      ruta: buildRutaConPrograma(INVESTIGACION_PATHS.proyectosLineas, null, {
        etapa: 'Proyecto',
      }),
    },
    {
      id: 'revision',
      label: 'Revisión y Entrevista',
      cantidad: revisionEntrevista,
      ruta: INVESTIGACION_PATHS.entrevistasRevisiones,
    },
    {
      id: 'defensa',
      label: 'Defensa Programada',
      cantidad: defensaProgramada,
      ruta: buildRutaConPrograma(INVESTIGACION_PATHS.defensasVeredictos, null, {
        estado: 'Defensa Programada',
      }),
    },
    {
      id: 'aprobados',
      label: 'Aprobados',
      cantidad: aprobados,
      ruta: buildRutaConPrograma(INVESTIGACION_PATHS.defensasVeredictos, null, {
        estado: 'Aprobado',
      }),
    },
  ].map((item) => ({
    ...item,
    porcentajeAncho:
      item.cantidad === 0 ? 0 : Math.round((item.cantidad / maxValor) * 100),
  }))
}

export function computeSituacionAcademicaPrograma(
  participantes = [],
  programaSeleccionado,
  referenceDate = new Date(),
) {
  const cursantes = participantes.filter(
    (p) =>
      p.programa === programaSeleccionado &&
      isCursanteSeguimientoAcademico(p),
  )

  const conAlerta = cursantes.filter((part) =>
    hasAlertaSituacionAcademica(part, referenceDate),
  ).length

  const total = cursantes.length
  const regulares = Math.max(0, total - conAlerta)
  return {
    total,
    regulares,
    conAlerta,
    regularesPct: total > 0 ? Math.round((regulares / total) * 100) : 0,
    conAlertaPct: total > 0 ? Math.round((conAlerta / total) * 100) : 0,
  }
}

export function computeProximasDefensasHitosPrograma(
  investigaciones = [],
  programaSeleccionado,
) {
  const prioridadFase = { defensas: 1, revisiones: 2, proyectos: 3 }
  return investigaciones
    .filter(
      (e) =>
        e.programa === programaSeleccionado &&
        !ESTADOS_INVESTIGACION_CERRADOS.has(e.estado),
    )
    .sort((a, b) => (prioridadFase[a.fase] ?? 9) - (prioridadFase[b.fase] ?? 9))
    .slice(0, 4)
    .map((exp) => {
      const fecha =
        exp.defensa?.nuevaFechaTentativa ||
        exp.defensa?.fecha ||
        exp.entrevistaPrivada?.fecha ||
        null
      const buscar = exp.participante?.cedula || exp.codigo || ''
      const baseRuta =
        exp.fase === 'defensas'
          ? INVESTIGACION_PATHS.defensasVeredictos
          : exp.fase === 'revisiones'
            ? INVESTIGACION_PATHS.entrevistasRevisiones
            : INVESTIGACION_PATHS.proyectosLineas
      const rutaDestino = buildRutaConPrograma(baseRuta, null, {
        ...(exp.fase === 'proyectos' ? { etapa: 'Proyecto' } : {}),
        buscar,
      })

      return {
        id: exp.id,
        codigo: exp.codigo,
        participanteNombre: getNombreCompleto(exp.participante),
        titulo: exp.titulo,
        estado: exp.estado,
        fechaLabel: fecha ?? exp.codigo,
        rutaDestino,
      }
    })
}
