import { getNombreCompleto } from '../../../utils/personFormatters'
import {
  PARTICIPANTES_PATHS,
  PERSONAL_ACADEMICO_PATHS,
} from '../../layout/constants/navigation'
import {
  CONDICIONES_PARTICIPANTE_ACTIVO,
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

function calcularPermanencia(fechaIngreso, aniosMaximos, referenceDate) {
  const ingreso = new Date(`${fechaIngreso}T00:00:00`)
  const limite = new Date(ingreso)
  limite.setFullYear(limite.getFullYear() + aniosMaximos)
  const mesesRestantes = Math.round(
    (limite.getTime() - referenceDate.getTime()) /
      (1000 * 60 * 60 * 24 * 30.4375),
  )
  return { mesesRestantes, fechaLimite: limite.toISOString().slice(0, 10) }
}

export function recolectarAlertasParticipantes(participantes, referenceDate) {
  const alertas = []
  for (const part of participantes) {
    const cond = part.condicionAcademica
    const nombre = getNombreCompleto(part)
    const cedula = part.cedula ?? '—'

    if (CONDICIONES_PARTICIPANTE_ACTIVO.has(cond) || cond === 'Suspendido') {
      const indice = Number(part.trayectoria?.indiceAcademico ?? 0)
      if (
        indice > 0 &&
        indice < UMBRALES_NORMATIVOS.INDICE_MINIMO_PERMANENCIA
      ) {
        alertas.push({
          id: `indice-${part.id}`,
          severidadBase: 'critica',
          categoria: 'Rendimiento Académico',
          titulo: 'Índice acumulado inferior al mínimo reglamentario',
          detalle: `Participante en condición "${cond}" por debajo del mínimo de permanencia.`,
          referenciaNormativa: 'Reglamento 2022 · Índice mínimo 14,50',
          contadorTexto: `Índice ${indice.toFixed(2).replace('.', ',')} / 20`,
          cedula,
          nombreCompleto: nombre,
          programa: part.programa,
          rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
        })
      }

      if (part.fechaIngreso) {
        const nivel = getNivelPrograma(part.programa)
        const baseAnios =
          UMBRALES_NORMATIVOS.PERMANENCIA_MAXIMA_ANIOS[nivel] ?? 4
        const aniosMaximos =
          baseAnios + Number(part.trayectoria?.prorrogaAprobadaAnios ?? 0)
        const { mesesRestantes, fechaLimite } = calcularPermanencia(
          part.fechaIngreso,
          aniosMaximos,
          referenceDate,
        )

        if (mesesRestantes < 0) {
          alertas.push({
            id: `perm-vencida-${part.id}`,
            severidadBase: 'critica',
            categoria: 'Permanencia Reglamentaria',
            titulo: 'Tiempo máximo de permanencia vencido',
            detalle: `Superó el lapso máximo de ${aniosMaximos} años desde el ingreso (${part.fechaIngreso}).`,
            referenciaNormativa: `Reglamento 2022 · Permanencia máx. ${aniosMaximos} años`,
            contadorTexto: `Venció el ${fechaLimite}`,
            cedula,
            nombreCompleto: nombre,
            programa: part.programa,
            rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
          })
        } else if (
          mesesRestantes <= UMBRALES_NORMATIVOS.MESES_AVISO_PERMANENCIA
        ) {
          alertas.push({
            id: `perm-prox-${part.id}`,
            severidadBase: 'preventiva',
            categoria: 'Permanencia Reglamentaria',
            titulo: 'Permanencia próxima al límite máximo',
            detalle: `Ingreso ${part.fechaIngreso} bajo régimen máximo de ${aniosMaximos} años.`,
            referenciaNormativa: `Reglamento 2022 · Permanencia máx. ${aniosMaximos} años`,
            contadorTexto: `Restan ${mesesRestantes} mes(es) · ${fechaLimite}`,
            cedula,
            nombreCompleto: nombre,
            programa: part.programa,
            rutaDestino: PARTICIPANTES_PATHS.trayectoriaAcademica,
          })
        }
      }
    }

    const movPendiente = (part.movimientos ?? []).find(
      (m) => m.estado === 'Pendiente',
    )
    if (movPendiente) {
      alertas.push({
        id: `mov-${part.id}-${movPendiente.id}`,
        severidadBase: 'tramite',
        categoria: 'Movimientos Académicos',
        titulo: `Solicitud pendiente: ${movPendiente.tipo}`,
        detalle:
          movPendiente.motivo || 'Solicitud registrada pendiente de resolución.',
        referenciaNormativa: 'Reglamento 2022 · Movimientos Académicos',
        contadorTexto: `Solicitada el ${movPendiente.fechaSolicitud}`,
        cedula,
        nombreCompleto: nombre,
        programa: part.programa,
        rutaDestino: PARTICIPANTES_PATHS.movimientosEgreso,
      })
    }

    if (
      cond === 'Aspirante' &&
      part.admision?.estado === 'Entrevista Programada'
    ) {
      alertas.push({
        id: `adm-${part.id}`,
        severidadBase: 'tramite',
        categoria: 'Admisión e Ingreso',
        titulo: 'Entrevista de admisión programada',
        detalle:
          part.admision?.propuestaInvestigacion?.tituloTentativo ||
          'Aspirante convocado a entrevista de selección.',
        referenciaNormativa: 'Reglamento 2022 · Proceso de Admisión',
        contadorTexto: part.admision?.fechaEntrevista
          ? `Fecha: ${part.admision.fechaEntrevista}`
          : 'Programada',
        cedula,
        nombreCompleto: nombre,
        programa: part.programa,
        rutaDestino: PARTICIPANTES_PATHS.admisionIngreso,
      })
    }
  }
  return alertas
}

export function recolectarAlertasPersonal(personalAcademico) {
  const alertas = []
  for (const person of personalAcademico) {
    if (person.procedencia !== 'Externo' || !person.disponible) continue
    const rec = person.recaudosExterno ?? {}
    const faltantes = [
      !rec.fondoNegroTitulo && 'Fondo negro',
      !rec.sintesisCurricular && 'Síntesis curricular',
      !rec.copiaCedula && 'Cédula',
      !rec.declaracionNoParentesco && 'No parentesco',
    ].filter(Boolean)

    if (faltantes.length > 0) {
      alertas.push({
        id: `recaudos-ext-${person.id}`,
        severidadBase: 'preventiva',
        categoria: 'Personal Académico',
        titulo: 'Docente externo con recaudos incompletos',
        detalle: `Faltan ${faltantes.length} recaudo(s): ${faltantes.join(', ')}.`,
        referenciaNormativa: 'Normativa 2015 · Credenciales Externas',
        contadorTexto: `${4 - faltantes.length} de 4 consignados`,
        cedula: person.cedula ?? '—',
        nombreCompleto: getNombreCompleto(person),
        programa: (person.programas ?? []).join(', ') || 'Postgrado UNEFA',
        rutaDestino: PERSONAL_ACADEMICO_PATHS.directorio,
      })
    }
  }
  return alertas
}
