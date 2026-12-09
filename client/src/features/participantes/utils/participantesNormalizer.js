import { normalizeVenezuelanPhonePrefix } from '../../../utils/personFormatters'
import {
  PROGRAMAS_POSTGRADO,
  RECAUDOS_ADMISION,
  REQUISITOS_GRADO,
} from '../constants/participantesConstants'

const DEFAULT_RECAUDOS = RECAUDOS_ADMISION.reduce((acc, item) => {
  acc[item.key] = false
  return acc
}, {})

const DEFAULT_REQUISITOS_GRADO = REQUISITOS_GRADO.reduce((acc, item) => {
  acc[item.key] = item.key === 'sinProcesoDisciplinario'
  return acc
}, {})

export function generateNextExpediente(records) {
  const year = new Date().getFullYear()
  const maxSeq = records.reduce((max, item) => {
    const match = /^EXP-\d{4}-(\d+)$/i.exec(item.expediente)
    if (!match) return max
    const parsed = Number.parseInt(match[1], 10)
    return Number.isNaN(parsed) ? max : Math.max(max, parsed)
  }, 0)
  return `EXP-${year}-${String(maxSeq + 1).padStart(3, '0')}`
}

export function normalizeParticipanteRecord(record) {
  const origenTitulo =
    record.origenTitulo === 'Nacional' || record.origenTitulo === 'Extranjero'
      ? record.origenTitulo
      : 'UNEFA'

  const rawRecaudos = record.admision?.recaudos ?? {}
  const recaudos = { ...DEFAULT_RECAUDOS }
  for (const item of RECAUDOS_ADMISION) {
    recaudos[item.key] = Boolean(rawRecaudos[item.key])
  }

  const rawRequisitos = record.egreso?.requisitosGrado ?? {}
  const requisitosGrado = { ...DEFAULT_REQUISITOS_GRADO }
  for (const item of REQUISITOS_GRADO) {
    if (item.key === 'sinProcesoDisciplinario') {
      requisitosGrado[item.key] =
        rawRequisitos[item.key] === undefined
          ? true
          : Boolean(rawRequisitos[item.key])
    } else {
      requisitosGrado[item.key] = Boolean(rawRequisitos[item.key])
    }
  }

  const trajectory = record.trayectoria ?? {}
  const reconocidas = trajectory.unidadesCreditoReconocidas ?? {}

  return {
    id: String(record.id ?? ''),
    expediente: String(record.expediente ?? '').trim(),
    cedula: String(record.cedula ?? '').trim(),
    nombres: String(record.nombres ?? '').trim(),
    apellidos: String(record.apellidos ?? '').trim(),
    fotoUrl: String(record.fotoUrl ?? '').trim(),
    telefono: normalizeVenezuelanPhonePrefix(record.telefono),
    correo: String(record.correo ?? '').trim(),
    origenTitulo,
    tituloPregrado: String(record.tituloPregrado ?? '').trim(),
    universidadOrigen: String(record.universidadOrigen ?? '').trim(),
    esExtranjeroResidente: Boolean(record.esExtranjeroResidente),
    programa: String(record.programa ?? PROGRAMAS_POSTGRADO[0].nombre),
    cohorte: String(record.cohorte ?? '2026-I'),
    periodoIngreso: String(record.periodoIngreso ?? '2026-2'),
    fechaPreinscripcion: record.fechaPreinscripcion ?? null,
    fechaIngreso: record.fechaIngreso ?? null,
    condicionAcademica: String(record.condicionAcademica ?? 'Aspirante'),
    periodoActual: record.periodoActual ?? null,
    terminoActual:
      record.terminoActual === null || record.terminoActual === undefined
        ? null
        : Number(record.terminoActual),
    inscritoPeriodoActual: Boolean(record.inscritoPeriodoActual),
    admision: {
      estado: String(record.admision?.estado ?? 'Preinscrito'),
      fechaEntrevista: record.admision?.fechaEntrevista ?? null,
      puntajeBaremo:
        record.admision?.puntajeBaremo === null ||
        record.admision?.puntajeBaremo === undefined
          ? null
          : Number(record.admision.puntajeBaremo),
      propuestaInvestigacion: {
        tituloTentativo: String(
          record.admision?.propuestaInvestigacion?.tituloTentativo ?? '',
        ).trim(),
        lineaInvestigacion: String(
          record.admision?.propuestaInvestigacion?.lineaInvestigacion ?? '',
        ).trim(),
      },
      recaudos,
      observaciones: String(record.admision?.observaciones ?? '').trim(),
    },
    trayectoria: {
      unidadesCreditoAprobadas: Math.max(
        0,
        Number(trajectory.unidadesCreditoAprobadas ?? 0),
      ),
      unidadesCreditoReconocidas: {
        internas: Math.max(0, Number(reconocidas.internas ?? 0)),
        externas: Math.max(0, Number(reconocidas.externas ?? 0)),
      },
      unidadesCreditoAcreditadas: Math.max(
        0,
        Number(trajectory.unidadesCreditoAcreditadas ?? 0),
      ),
      indiceAcademico: Math.max(
        0,
        Math.min(20, Number(trajectory.indiceAcademico ?? 0)),
      ),
      prorrogaAprobadaAnios: Math.max(
        0,
        Number(trajectory.prorrogaAprobadaAnios ?? 0),
      ),
      idiomaInstrumental: {
        idioma: String(trajectory.idiomaInstrumental?.idioma ?? 'Inglés'),
        estado: String(trajectory.idiomaInstrumental?.estado ?? 'Pendiente'),
        nota:
          trajectory.idiomaInstrumental?.nota === null ||
          trajectory.idiomaInstrumental?.nota === undefined
            ? null
            : Number(trajectory.idiomaInstrumental.nota),
      },
      estudiosIndividualizados: {
        aprobados: Math.max(
          0,
          Number(trajectory.estudiosIndividualizados?.aprobados ?? 0),
        ),
        enCurso: Boolean(trajectory.estudiosIndividualizados?.enCurso),
      },
      investigacion: {
        etapa: String(trajectory.investigacion?.etapa ?? 'Sin iniciar'),
        tituloTrabajo: String(
          trajectory.investigacion?.tituloTrabajo ?? '',
        ).trim(),
        lineaInvestigacion: String(
          trajectory.investigacion?.lineaInvestigacion ?? '',
        ).trim(),
        tutorNombre: String(trajectory.investigacion?.tutorNombre ?? '').trim(),
      },
      asignaturasCursadas: Array.isArray(trajectory.asignaturasCursadas)
        ? trajectory.asignaturasCursadas.map((item) => ({
            codigo: String(item.codigo ?? '').trim(),
            nombre: String(item.nombre ?? '').trim(),
            uc: Math.max(0, Number(item.uc ?? 0)),
            periodo: String(item.periodo ?? '').trim(),
            calificacion:
              item.calificacion === null || item.calificacion === undefined
                ? null
                : Number(item.calificacion),
            estado: String(item.estado ?? 'Cursando'),
            intento: Number(item.intento ?? 1),
            inasistenciaPct: Math.max(0, Number(item.inasistenciaPct ?? 0)),
            pruebaSuficiencia: Boolean(item.pruebaSuficiencia),
          }))
        : [],
    },
    movimientos: Array.isArray(record.movimientos)
      ? record.movimientos.map((mov) => ({
          id: String(mov.id ?? ''),
          tipo: String(mov.tipo ?? 'Retiro'),
          causal: mov.causal ?? null,
          programaDestino: mov.programaDestino ?? null,
          fechaSolicitud: String(mov.fechaSolicitud ?? ''),
          periodo: String(mov.periodo ?? ''),
          motivo: String(mov.motivo ?? '').trim(),
          estado: String(mov.estado ?? 'Pendiente'),
          resolucion: String(mov.resolucion ?? '').trim(),
          fechaResolucion: mov.fechaResolucion ?? null,
        }))
      : [],
    cambiosProgramaRealizados: Math.max(
      0,
      Number(record.cambiosProgramaRealizados ?? 0),
    ),
    reingresosAcademicosRealizados: Math.max(
      0,
      Number(record.reingresosAcademicosRealizados ?? 0),
    ),
    egreso: {
      elegibleGrado: Boolean(record.egreso?.elegibleGrado),
      modalidadGrado: record.egreso?.modalidadGrado ?? null,
      fechaEgreso: record.egreso?.fechaEgreso ?? null,
      requisitosGrado,
    },
  }
}
