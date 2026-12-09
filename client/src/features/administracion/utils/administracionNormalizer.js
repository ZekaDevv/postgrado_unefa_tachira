import {
  ESTADOS_PERIODO,
  ESTADOS_PROGRAMA,
  NIVELES_PROGRAMA,
  RESULTADOS_AUDITORIA,
  ROL_LABELS,
} from '../constants/administracionConstants'

export function getCurrentTimestampLabel() {
  const now = new Date()
  const yyyy = now.getFullYear()
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  const hh = String(now.getHours()).padStart(2, '0')
  const min = String(now.getMinutes()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`
}

export function formatShortDate(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return '—'
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  return `${parts[2]}/${parts[1]}/${parts[0]}`
}

export function normalizePrograma(item) {
  const nivel = NIVELES_PROGRAMA.includes(item?.nivel)
    ? item.nivel
    : 'Maestría'
  const estado = ESTADOS_PROGRAMA.includes(item?.estado)
    ? item.estado
    : 'Activo'

  return {
    id: String(item?.id ?? '').trim(),
    codigo: String(item?.codigo ?? '').trim().toUpperCase(),
    nombre: String(item?.nombre ?? '').trim(),
    nivel,
    coordinador: String(item?.coordinador ?? '').trim(),
    coordinadorFotoUrl: String(item?.coordinadorFotoUrl ?? '').trim(),
    vigenciaInicio: String(item?.vigenciaInicio ?? '').trim(),
    vigenciaFin: String(item?.vigenciaFin ?? '').trim(),
    versionPlan: String(item?.versionPlan ?? '').trim(),
    ucMinimas: Number(item?.ucMinimas) || (nivel === 'Doctorado' ? 45 : 24),
    permanenciaMaxAnios:
      Number(item?.permanenciaMaxAnios) || (nivel === 'Doctorado' ? 5 : 4),
    estado,
    observaciones: String(item?.observaciones ?? '').trim(),
  }
}

export function normalizePeriodo(item) {
  const estado = ESTADOS_PERIODO.includes(item?.estado)
    ? item.estado
    : 'Planificado'

  return {
    id: String(item?.id ?? '').trim(),
    codigo: String(item?.codigo ?? '').trim(),
    nombre: String(item?.nombre ?? '').trim(),
    cohorte: String(item?.cohorte ?? '').trim(),
    fechaInicio: String(item?.fechaInicio ?? '').trim(),
    fechaFin: String(item?.fechaFin ?? '').trim(),
    calendarioAprobado: Boolean(item?.calendarioAprobado),
    estado,
    observaciones: String(item?.observaciones ?? '').trim(),
  }
}

export function normalizeEstadoProceso(item) {
  const estados = Array.isArray(item?.estados)
    ? item.estados.map((s) => String(s ?? '').trim()).filter(Boolean)
    : []
  const rolesAutorizados = Array.isArray(item?.rolesAutorizados)
    ? item.rolesAutorizados.filter((r) => Boolean(ROL_LABELS[r]))
    : []

  return {
    id: String(item?.id ?? '').trim(),
    proceso: String(item?.proceso ?? '').trim(),
    descripcion: String(item?.descripcion ?? '').trim(),
    estados,
    rolesAutorizados,
  }
}

export function normalizeUsuarioAdmin(item) {
  const rol = ROL_LABELS[item?.rol] ? item.rol : 'COORDINADOR_PROGRAMA'
  return {
    id: String(item?.id ?? '').trim(),
    usuario: String(item?.usuario ?? '').trim().toLowerCase(),
    cedula: String(item?.cedula ?? '').trim(),
    nombres: String(item?.nombres ?? '').trim(),
    apellidos: String(item?.apellidos ?? '').trim(),
    fotoUrl: String(item?.fotoUrl ?? '').trim(),
    cargo: String(item?.cargo ?? '').trim(),
    correo: String(item?.correo ?? '').trim().toLowerCase(),
    rol,
    programaAsignado:
      rol === 'COORDINADOR_PROGRAMA'
        ? String(item?.programaAsignado ?? 'DIE').trim()
        : 'Todos los programas',
    nucleo: String(item?.nucleo ?? 'Núcleo Táchira').trim(),
    activo: item?.activo !== false,
    ultimoAcceso: String(item?.ultimoAcceso ?? 'Sin registro').trim(),
  }
}

export function normalizeAuditoriaItem(item) {
  const resultado = RESULTADOS_AUDITORIA.includes(item?.resultado)
    ? item.resultado
    : 'Exitoso'
  return {
    id: String(item?.id ?? '').trim(),
    fechaHora: String(item?.fechaHora ?? getCurrentTimestampLabel()).trim(),
    usuario: String(item?.usuario ?? 'sistema').trim(),
    rol: ROL_LABELS[item?.rol] ? item.rol : 'ADMINISTRADOR',
    modulo: String(item?.modulo ?? 'Programas y Catálogos').trim(),
    accion: String(item?.accion ?? 'Actualización').trim(),
    entidad: String(item?.entidad ?? '—').trim(),
    detalle: String(item?.detalle ?? '').trim(),
    resultado,
  }
}

export function normalizeRespaldoItem(item) {
  return {
    id: String(item?.id ?? '').trim(),
    fechaHora: String(item?.fechaHora ?? getCurrentTimestampLabel()).trim(),
    usuario: String(item?.usuario ?? 'sistema').trim(),
    alcance: String(item?.alcance ?? 'Respaldo Integral del Sistema').trim(),
    clavesIncluidas: Number(item?.clavesIncluidas) || 0,
    tamanoKb: Number(item?.tamanoKb) || 0,
    estado: String(item?.estado ?? 'Completado').trim(),
    archivo: String(item?.archivo ?? '').trim(),
    observaciones: String(item?.observaciones ?? '').trim(),
  }
}
