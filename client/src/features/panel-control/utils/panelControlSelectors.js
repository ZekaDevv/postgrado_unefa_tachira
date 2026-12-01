import {
  INVESTIGACION_PATHS,
  PARTICIPANTES_PATHS,
} from '../../layout/constants/navigation'
import {
  CONDICIONES_PARTICIPANTE_ACTIVO,
  ESTADOS_INVESTIGACION_CERRADOS,
  PROGRAMAS_POSTGRADO_CATALOGO,
} from '../constants/panelControlConstants'
import {
  getNivelDePrograma,
  isDefensaAprobada,
  isDefensaEvaluada,
  summarizeInvestigaciones,
  summarizeParticipantes,
  summarizePersonal,
} from './panelControlAggregators'

export { getNivelDePrograma, isDefensaAprobada, isDefensaEvaluada }
export { buildAlertasNormativas } from './panelControlAlertasHelpers'
export { buscarTransversal360 } from './panelControlBusqueda360'

export function filterDataByNivel(
  participantes = [],
  personalAcademico = [],
  investigaciones = [],
  nivelFilter = 'Todos',
) {
  if (!nivelFilter || nivelFilter === 'Todos') {
    return { participantes, personalAcademico, investigaciones }
  }
  return {
    participantes: participantes.filter(
      (item) => getNivelDePrograma(item.programa) === nivelFilter,
    ),
    personalAcademico: personalAcademico.filter((item) =>
      (item.programas ?? []).some(
        (programa) => getNivelDePrograma(programa) === nivelFilter,
      ),
    ),
    investigaciones: investigaciones.filter(
      (item) =>
        (item.nivel || getNivelDePrograma(item.programa)) === nivelFilter,
    ),
  }
}

export function computeResumenEjecutivoMetrics(
  participantes = [],
  personalAcademico = [],
  investigaciones = [],
  nivelFilter = 'Todos',
) {
  const filtered = filterDataByNivel(
    participantes,
    personalAcademico,
    investigaciones,
    nivelFilter,
  )
  const part = summarizeParticipantes(filtered.participantes)
  const pers = summarizePersonal(filtered.personalAcademico)
  const inv = summarizeInvestigaciones(filtered.investigaciones)

  return {
    ...part,
    ...pers,
    investigacionesTotal: inv.investigacionesTotal,
    investigacionesEnCurso: inv.investigacionesEnCurso,
    investigacionesPorEtapa: inv.investigacionesPorEtapa,
    defensasEvaluadas: inv.defensasEvaluadas,
    defensasAprobadas: inv.defensasAprobadas,
    defensasProgramadas: inv.defensasProgramadas,
    defensasConMencion: inv.defensasConMencion,
    avanceInvestigativoPct: inv.avanceInvestigativoPct,
  }
}

export function buildRutaInvestigacionSteps(
  participantes = [],
  investigaciones = [],
  nivelFilter = 'Todos',
) {
  const filtered = filterDataByNivel(
    participantes,
    [],
    investigaciones,
    nivelFilter,
  )
  const part = summarizeParticipantes(filtered.participantes)
  const inv = summarizeInvestigaciones(filtered.investigaciones)

  const rawSteps = [
    {
      id: 'escolaridad',
      orden: '01',
      titulo: 'Escolaridad Activa',
      cantidad: part.participantesEscolaridad,
      detalle: `${part.participantesActivos} participantes activos`,
      ruta: PARTICIPANTES_PATHS.trayectoriaAcademica,
    },
    {
      id: 'proyectos',
      orden: '02',
      titulo: 'Proyectos y Líneas',
      cantidad: inv.investigacionesPorEtapa.proyectos,
      detalle: `${inv.consignados} consignados`,
      ruta: INVESTIGACION_PATHS.proyectosLineas,
    },
    {
      id: 'revisiones',
      orden: '03',
      titulo: 'Entrevistas y Revisiones',
      cantidad: inv.investigacionesPorEtapa.revisiones,
      detalle: `${inv.entrevistasOAptos} en entrevista o aptos`,
      ruta: INVESTIGACION_PATHS.entrevistasRevisiones,
    },
    {
      id: 'defensas',
      orden: '04',
      titulo: 'Defensas y Veredictos',
      cantidad: inv.investigacionesPorEtapa.defensas,
      detalle: `${inv.defensasAprobadas} aprobadas`,
      ruta: INVESTIGACION_PATHS.defensasVeredictos,
    },
  ]

  const totalFlujo = rawSteps.reduce((sum, step) => sum + step.cantidad, 0)
  return {
    totalFlujo,
    steps: rawSteps.map((step) => ({
      ...step,
      porcentaje:
        totalFlujo > 0 ? Math.round((step.cantidad / totalFlujo) * 100) : 0,
    })),
  }
}

export function buildProgramasComparativa(
  participantes = [],
  personalAcademico = [],
  investigaciones = [],
  nivelFilter = 'Todos',
) {
  const rows = PROGRAMAS_POSTGRADO_CATALOGO.map((programa) => {
    const invPrograma = investigaciones.filter(
      (exp) => exp.programa === programa.nombre,
    )
    return {
      id: programa.id,
      nombre: programa.nombre,
      nivel: programa.nivel,
      enFiltroNivel: nivelFilter === 'Todos' || programa.nivel === nivelFilter,
      participantesActivos: participantes.filter(
        (item) =>
          item.programa === programa.nombre &&
          CONDICIONES_PARTICIPANTE_ACTIVO.has(item.condicionAcademica),
      ).length,
      tutoresDisponibles: personalAcademico.filter(
        (person) =>
          Boolean(person.disponible) &&
          Array.isArray(person.roles) &&
          person.roles.includes('Tutor') &&
          Array.isArray(person.programas) &&
          person.programas.includes(programa.nombre),
      ).length,
      investigacionesActivas: invPrograma.filter(
        (exp) => !ESTADOS_INVESTIGACION_CERRADOS.has(exp.estado),
      ).length,
      defensasAprobadas: invPrograma.filter((exp) => isDefensaAprobada(exp))
        .length,
    }
  })

  const maxValor = Math.max(
    1,
    ...rows.flatMap((row) => [
      row.participantesActivos,
      row.tutoresDisponibles,
      row.investigacionesActivas,
    ]),
  )

  return rows.map((row) => ({
    ...row,
    participantesPct: Math.round((row.participantesActivos / maxValor) * 100),
    tutoresPct: Math.round((row.tutoresDisponibles / maxValor) * 100),
    investigacionesPct: Math.round((row.investigacionesActivas / maxValor) * 100),
  }))
}
