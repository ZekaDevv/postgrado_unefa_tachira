import { INVESTIGACION_PATHS } from '../../layout/constants/navigation'
import {
  CONDICIONES_PARTICIPANTE_ACTIVO,
  ESTADOS_INVESTIGACION_CERRADOS,
  PROGRAMAS_POSTGRADO_CATALOGO,
  UMBRALES_NORMATIVOS,
} from '../constants/panelControlConstants'

export function getNivelPrograma(nombrePrograma) {
  const found = PROGRAMAS_POSTGRADO_CATALOGO.find(
    (item) => item.nombre === nombrePrograma,
  )
  if (found) return found.nivel
  return typeof nombrePrograma === 'string' &&
    nombrePrograma.startsWith('Doctorado')
    ? 'Doctorado'
    : 'Maestría'
}

export function filterByNivel(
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
      (item) => getNivelPrograma(item.programa) === nivelFilter,
    ),
    personalAcademico: personalAcademico.filter((item) =>
      (item.programas ?? []).some(
        (prog) => getNivelPrograma(prog) === nivelFilter,
      ),
    ),
    investigaciones: investigaciones.filter(
      (item) => (item.nivel || getNivelPrograma(item.programa)) === nivelFilter,
    ),
  }
}

export function computeKpisResumen({
  participantes = [],
  personalAcademico = [],
  investigaciones = [],
  nivelFilter = 'Todos',
}) {
  const filtered = filterByNivel(
    participantes,
    personalAcademico,
    investigaciones,
    nivelFilter,
  )
  const partList = filtered.participantes
  const persList = filtered.personalAcademico
  const invList = filtered.investigaciones

  const activos = partList.filter((p) =>
    CONDICIONES_PARTICIPANTE_ACTIVO.has(p.condicionAcademica),
  )
  const enEscolaridad = activos.filter(
    (p) => p.condicionAcademica !== 'Solo Trabajo/Tesis',
  ).length
  const soloTesis = activos.filter(
    (p) => p.condicionAcademica === 'Solo Trabajo/Tesis',
  ).length
  const cursantesTotales = partList.filter(
    (p) =>
      p.condicionAcademica !== 'Aspirante' &&
      p.condicionAcademica !== 'Retirado',
  )
  const pctActivos =
    cursantesTotales.length > 0
      ? Math.round((activos.length / cursantesTotales.length) * 100)
      : 0

  const invEnCurso = invList.filter(
    (exp) => !ESTADOS_INVESTIGACION_CERRADOS.has(exp.estado),
  ).length
  const invAprobadas = invList.filter(
    (exp) =>
      exp.estado === 'Aprobado (Pend. Tomo)' ||
      exp.estado === 'Cerrado / Consignado' ||
      exp.veredicto?.resultado === 'Aprobado' ||
      exp.veredicto?.resultado === 'Aprobado con Mención',
  ).length
  const pctAprobados =
    invList.length > 0 ? Math.round((invAprobadas / invList.length) * 100) : 0

  const docentesActivos = persList.filter((p) => Boolean(p.disponible))
  const tutoresDisponibles = docentesActivos.filter(
    (p) => Array.isArray(p.roles) && p.roles.includes('Tutor'),
  ).length
  const pctTutores =
    persList.length > 0
      ? Math.round((tutoresDisponibles / persList.length) * 100)
      : 0

  const indices = cursantesTotales
    .map((p) => Number(p.trayectoria?.indiceAcademico ?? 0))
    .filter((v) => v > 0)
  const indicePromedio =
    indices.length > 0
      ? Number(
          (indices.reduce((a, b) => a + b, 0) / indices.length).toFixed(2),
        )
      : 0
  const pctIndice = Math.round((indicePromedio / 20) * 100)

  return [
    {
      id: 'participantes-activos',
      titulo: 'Participantes Activos',
      valorPrincipal: String(activos.length),
      unidad: `de ${partList.length} registrados`,
      subtitulo: `${enEscolaridad} en escolaridad · ${soloTesis} solo tesis`,
      progresoPct: pctActivos,
      progresoLabel: `${pctActivos}% retención activa`,
      tone: 'brand',
    },
    {
      id: 'proyectos-investigacion',
      titulo: 'Proyectos en Curso vs. Aprobados',
      valorPrincipal: `${invEnCurso} / ${invAprobadas}`,
      unidad: `${invList.length} expedientes`,
      subtitulo: `${invEnCurso} en curso · ${invAprobadas} aprobados`,
      progresoPct: pctAprobados,
      progresoLabel: `${pctAprobados}% con defensa aprobada`,
      tone: 'accent',
    },
    {
      id: 'planta-docente',
      titulo: 'Planta Docente y Tutores',
      valorPrincipal: String(tutoresDisponibles),
      unidad: `tutores de ${docentesActivos.length} activos`,
      subtitulo: `${persList.length} profesionales en directorio`,
      progresoPct: pctTutores,
      progresoLabel: `${pctTutores}% habilitados como tutor`,
      tone: 'success',
    },
    {
      id: 'indice-academico',
      titulo: 'Índice Académico Promedio',
      valorPrincipal:
        indicePromedio > 0 ? indicePromedio.toFixed(2).replace('.', ',') : '—',
      unidad: 'sobre 20,00 pts',
      subtitulo: `Mín. permanencia ${UMBRALES_NORMATIVOS.INDICE_MINIMO_PERMANENCIA.toFixed(2).replace('.', ',')} · Tesis ${UMBRALES_NORMATIVOS.NOTA_MINIMA_APROBATORIA}`,
      progresoPct: pctIndice,
      progresoLabel: `${pctIndice}% de la escala`,
      tone: 'info',
    },
  ]
}

export function computePipelineInvestigacion(
  investigaciones = [],
  nivelFilter = 'Todos',
) {
  const { investigaciones: list } = filterByNivel(
    [],
    [],
    investigaciones,
    nivelFilter,
  )
  const total = Math.max(1, list.length)

  const etapa1 = list.filter(
    (e) =>
      e.estado === 'Propuesta en Comité' || e.estado === 'Tema Aprobado',
  )
  const etapa2 = list.filter(
    (e) =>
      e.estado === 'Proyecto en Desarrollo' ||
      e.estado === 'Proyecto Consignado',
  )
  const etapa3 = list.filter((e) => e.fase === 'revisiones')
  const etapa4 = list.filter((e) => e.fase === 'defensas')

  const defs = [
    {
      id: 'comite-tema',
      paso: '1. Comité y Tema',
      conteo: etapa1.length,
      detalle: 'Propuesta y aprobación de tema',
      ruta: INVESTIGACION_PATHS.proyectosLineas,
    },
    {
      id: 'proyecto-tutor',
      paso: '2. Proyecto y Tutor',
      conteo: etapa2.length,
      detalle: 'Desarrollo y consignación',
      ruta: INVESTIGACION_PATHS.proyectosLineas,
    },
    {
      id: 'revision-entrevista',
      paso: '3. Revisión y Entrevista',
      conteo: etapa3.length,
      detalle: 'Jurado, rústicos y entrevista',
      ruta: INVESTIGACION_PATHS.entrevistasRevisiones,
    },
    {
      id: 'defensa-veredicto',
      paso: '4. Defensa y Veredicto',
      conteo: etapa4.length,
      detalle: 'Actos públicos y cierre',
      ruta: INVESTIGACION_PATHS.defensasVeredictos,
    },
  ]

  return defs.map((item) => ({
    ...item,
    porcentaje: Math.round((item.conteo / total) * 100),
  }))
}

export function computeDistribucionProgramas(
  participantes = [],
  investigaciones = [],
  nivelFilter = 'Todos',
) {
  const rows = PROGRAMAS_POSTGRADO_CATALOGO.map((programa) => {
    const participantesActivos = participantes.filter(
      (p) =>
        p.programa === programa.nombre &&
        CONDICIONES_PARTICIPANTE_ACTIVO.has(p.condicionAcademica),
    ).length

    const trabajosInvestigacion = investigaciones.filter(
      (e) =>
        e.programa === programa.nombre &&
        !ESTADOS_INVESTIGACION_CERRADOS.has(e.estado),
    ).length

    return {
      id: programa.id,
      nombre: programa.nombre,
      nivel: programa.nivel,
      enFiltroNivel: nivelFilter === 'Todos' || programa.nivel === nivelFilter,
      participantesActivos,
      trabajosInvestigacion,
    }
  })

  const maxValor = Math.max(
    1,
    ...rows.flatMap((r) => [r.participantesActivos, r.trabajosInvestigacion]),
  )

  return rows.map((row) => ({
    ...row,
    participantesPct: Math.round((row.participantesActivos / maxValor) * 100),
    investigacionesPct: Math.round(
      (row.trabajosInvestigacion / maxValor) * 100,
    ),
  }))
}
