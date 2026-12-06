import { getNombreCompleto } from '../../../utils/personFormatters'
import { INVESTIGACION_PATHS } from '../../layout/constants/navigation'
import {
  CONDICIONES_PARTICIPANTE_ACTIVO,
  ESTADOS_INVESTIGACION_CERRADOS,
  PROGRAMAS_POSTGRADO,
  UMBRALES_NORMATIVOS,
} from '../constants/panelControlConstants'
import {
  calcularMesesPermanencia,
  computeAlertasPorPrograma,
  getNivelDePrograma,
} from './panelControlAlertas'
import { buscarEnPrograma } from './panelControlBusqueda'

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
      (p) =>
        p.programa === prog.nombre &&
        CONDICIONES_PARTICIPANTE_ACTIVO.has(p.condicionAcademica),
    ).length
    return { ...prog, participantesActivos }
  })
}

export function computeMetricasPrograma(data, programaSeleccionado) {
  const { participantes, personalAcademico, investigaciones } =
    filterProgramaData(data, programaSeleccionado)

  const participantesActivos = participantes.filter((p) =>
    CONDICIONES_PARTICIPANTE_ACTIVO.has(p.condicionAcademica),
  ).length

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

  const tutoresDisponibles = personalAcademico.filter(
    (p) =>
      Boolean(p.disponible) &&
      Array.isArray(p.roles) &&
      p.roles.includes('Tutor'),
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
  const defensaProgramada = list.filter(
    (e) =>
      e.estado === 'Defensa Programada' ||
      e.estado === 'Suspendida / Reprogramada',
  ).length
  const aprobados = list.filter(
    (e) =>
      e.estado === 'Aprobado (Pend. Tomo)' ||
      e.estado === 'Cerrado / Consignado' ||
      e.veredicto?.resultado === 'Aprobado' ||
      e.veredicto?.resultado === 'Aprobado con Mención',
  ).length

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
      ruta: INVESTIGACION_PATHS.proyectosLineas,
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
      ruta: INVESTIGACION_PATHS.defensasVeredictos,
    },
    {
      id: 'aprobados',
      label: 'Aprobados',
      cantidad: aprobados,
      ruta: INVESTIGACION_PATHS.defensasVeredictos,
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
      (CONDICIONES_PARTICIPANTE_ACTIVO.has(p.condicionAcademica) ||
        p.condicionAcademica === 'Suspendido'),
  )

  let conAlerta = 0
  for (const part of cursantes) {
    const indice = Number(part.trayectoria?.indiceAcademico ?? 0)
    const bajoIndice =
      indice > 0 && indice < UMBRALES_NORMATIVOS.INDICE_MINIMO_PERMANENCIA

    let alertaPermanencia = false
    if (part.fechaIngreso) {
      const nivel = getNivelDePrograma(part.programa)
      const baseAnios =
        UMBRALES_NORMATIVOS.PERMANENCIA_ANIOS_POR_NIVEL[nivel] ?? 4
      const aniosMax =
        baseAnios + Number(part.trayectoria?.prorrogaAprobadaAnios ?? 0)
      const { mesesRestantes } = calcularMesesPermanencia(
        part.fechaIngreso,
        aniosMax,
        referenceDate,
      )
      alertaPermanencia =
        mesesRestantes <= UMBRALES_NORMATIVOS.MESES_AVISO_PERMANENCIA
    }

    if (
      bajoIndice ||
      alertaPermanencia ||
      part.condicionAcademica === 'En Riesgo' ||
      part.condicionAcademica === 'Suspendido'
    ) {
      conAlerta += 1
    }
  }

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
      const rutaDestino =
        exp.fase === 'defensas'
          ? INVESTIGACION_PATHS.defensasVeredictos
          : exp.fase === 'revisiones'
            ? INVESTIGACION_PATHS.entrevistasRevisiones
            : INVESTIGACION_PATHS.proyectosLineas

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
