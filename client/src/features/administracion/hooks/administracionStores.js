import { createLocalStore } from '../../../utils/createLocalStore'
import { generateSequentialId } from '../../../utils/personFormatters'
import {
  ADMIN_STORAGE_KEYS,
  MATRIZ_PERMISOS_INICIAL,
} from '../constants/administracionConstants'
import auditoriaMock from '../data/auditoriaMock.json'
import estadosProcesoMock from '../data/estadosProcesoMock.json'
import periodosCatalogoMock from '../data/periodosCatalogoMock.json'
import programasCatalogoMock from '../data/programasCatalogoMock.json'
import respaldosMock from '../data/respaldosMock.json'
import usuariosAdminMock from '../data/usuariosAdminMock.json'
import {
  getCurrentTimestampLabel,
  normalizeAuditoriaItem,
  normalizeEstadoProceso,
  normalizePeriodo,
  normalizePrograma,
  normalizeRespaldoItem,
  normalizeUsuarioAdmin,
} from '../utils/administracionNormalizer'

export const programasStore = createLocalStore({
  storageKey: ADMIN_STORAGE_KEYS.programas,
  initialData: programasCatalogoMock,
  normalize: normalizePrograma,
})

export const periodosStore = createLocalStore({
  storageKey: ADMIN_STORAGE_KEYS.periodos,
  initialData: periodosCatalogoMock,
  normalize: normalizePeriodo,
})

export const estadosProcesoStore = createLocalStore({
  storageKey: ADMIN_STORAGE_KEYS.estadosProceso,
  initialData: estadosProcesoMock,
  normalize: normalizeEstadoProceso,
})

export const usuariosStore = createLocalStore({
  storageKey: ADMIN_STORAGE_KEYS.usuarios,
  initialData: usuariosAdminMock,
  normalize: normalizeUsuarioAdmin,
})

export const permisosStore = createLocalStore({
  storageKey: ADMIN_STORAGE_KEYS.permisos,
  initialData: MATRIZ_PERMISOS_INICIAL,
})

export const auditoriaStore = createLocalStore({
  storageKey: ADMIN_STORAGE_KEYS.auditoria,
  initialData: auditoriaMock,
  normalize: normalizeAuditoriaItem,
})

export const respaldosStore = createLocalStore({
  storageKey: ADMIN_STORAGE_KEYS.respaldos,
  initialData: respaldosMock,
  normalize: normalizeRespaldoItem,
})

export function appendAuditLog({
  usuario,
  rol,
  modulo,
  accion,
  entidad,
  detalle,
  resultado = 'Exitoso',
}) {
  auditoriaStore.setRecords((prev) => [
    normalizeAuditoriaItem({
      id: generateSequentialId(prev, 'AUD', 3),
      fechaHora: getCurrentTimestampLabel(),
      usuario: usuario || 'sistema',
      rol: rol || 'ADMINISTRADOR',
      modulo,
      accion,
      entidad,
      detalle,
      resultado,
    }),
    ...prev,
  ])
}
