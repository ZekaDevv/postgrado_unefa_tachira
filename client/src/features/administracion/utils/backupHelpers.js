import {
  getTodayIsoDate,
  triggerBlobDownload,
} from '../../../utils/fileDownload'
import { ADMIN_STORAGE_KEYS } from '../constants/administracionConstants'

const BACKUP_SIGNATURE = 'UNEFA_POSTGRADO_TACHIRA_BACKUP_V1'

const SCOPE_PREFIXES = {
  'Respaldo Integral del Sistema': null,
  'Catálogos y Configuración': [
    ADMIN_STORAGE_KEYS.programas,
    ADMIN_STORAGE_KEYS.periodos,
    ADMIN_STORAGE_KEYS.estadosProceso,
  ],
  'Usuarios, Permisos y Auditoría': [
    ADMIN_STORAGE_KEYS.usuarios,
    ADMIN_STORAGE_KEYS.permisos,
    ADMIN_STORAGE_KEYS.auditoria,
  ],
}

export function collectSystemStorageSnapshot(alcance = 'Respaldo Integral del Sistema') {
  const data = {}
  if (typeof window === 'undefined') {
    return { data, count: 0 }
  }

  const allowedKeys = SCOPE_PREFIXES[alcance] ?? null

  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i)
    if (!key) continue
    const matchesSystem =
      key.startsWith('unefa-postgrado-') || key.startsWith('unefa_')
    if (!matchesSystem) continue
    if (allowedKeys && !allowedKeys.includes(key)) continue

    try {
      const raw = window.localStorage.getItem(key)
      data[key] = raw ? JSON.parse(raw) : null
    } catch {
      data[key] = window.localStorage.getItem(key)
    }
  }

  return { data, count: Object.keys(data).length }
}

export function createAndDownloadBackup({ alcance, usuario, observaciones }) {
  const { data, count } = collectSystemStorageSnapshot(alcance)
  const todayIso = getTodayIsoDate()
  const slug =
    alcance === 'Catálogos y Configuración'
      ? 'catalogos'
      : alcance === 'Usuarios, Permisos y Auditoría'
        ? 'seguridad'
        : 'integral'
  const filename = `respaldo-${slug}-unefa-${todayIso}.json`

  const payload = {
    signature: BACKUP_SIGNATURE,
    generatedAt: new Date().toISOString(),
    generatedBy: usuario,
    alcance,
    observaciones: observaciones?.trim() ?? '',
    keysCount: count,
    storage: data,
  }

  const serialized = JSON.stringify(payload, null, 2)
  const blob = new Blob([serialized], { type: 'application/json;charset=utf-8' })
  const tamanoKb = Math.max(1, Number((blob.size / 1024).toFixed(1)))

  triggerBlobDownload(blob, filename)

  return {
    archivo: filename,
    clavesIncluidas: count,
    tamanoKb,
  }
}

export function parseBackupJsonContent(rawText) {
  let parsed
  try {
    parsed = JSON.parse(rawText)
  } catch {
    return {
      ok: false,
      error: 'El archivo seleccionado no tiene un formato JSON válido.',
    }
  }

  if (
    !parsed ||
    parsed.signature !== BACKUP_SIGNATURE ||
    typeof parsed.storage !== 'object' ||
    parsed.storage === null
  ) {
    return {
      ok: false,
      error:
        'El archivo no corresponde a un respaldo oficial del Sistema de Postgrado UNEFA Táchira.',
    }
  }

  const keys = Object.keys(parsed.storage).filter(
    (key) => key.startsWith('unefa-postgrado-') || key.startsWith('unefa_'),
  )

  if (keys.length === 0) {
    return {
      ok: false,
      error: 'El respaldo no contiene registros restaurables del sistema.',
    }
  }

  return {
    ok: true,
    metadata: {
      generatedAt: parsed.generatedAt ?? '',
      generatedBy: parsed.generatedBy ?? 'sistema',
      alcance: parsed.alcance ?? 'Respaldo Integral del Sistema',
      keys,
      storage: parsed.storage,
    },
  }
}

export function applyBackupSnapshot(storageMap) {
  if (typeof window === 'undefined') return 0
  let restored = 0
  Object.entries(storageMap).forEach(([key, value]) => {
    if (!key.startsWith('unefa-postgrado-') && !key.startsWith('unefa_')) return
    try {
      const serialized =
        typeof value === 'string' ? value : JSON.stringify(value)
      window.localStorage.setItem(key, serialized)
      restored += 1
    } catch {
      // Ignorar errores de escritura en almacenamiento local
    }
  })
  return restored
}
