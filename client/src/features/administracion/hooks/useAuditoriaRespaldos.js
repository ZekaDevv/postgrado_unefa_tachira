import { useCallback, useSyncExternalStore } from 'react'
import { generateSequentialId } from '../../../utils/personFormatters'
import { useAuth } from '../../auth/hooks/useAuth'
import {
  getCurrentTimestampLabel,
  normalizeRespaldoItem,
} from '../utils/administracionNormalizer'
import {
  appendAuditLog,
  auditoriaStore,
  respaldosStore,
} from './administracionStores'

export function useAuditoriaRespaldos() {
  const { user } = useAuth()
  const auditoria = useSyncExternalStore(
    auditoriaStore.subscribe,
    auditoriaStore.getSnapshot,
  )
  const respaldos = useSyncExternalStore(
    respaldosStore.subscribe,
    respaldosStore.getSnapshot,
  )

  const actor = user?.usuario ?? 'sistema'
  const actorRol = user?.rol ?? 'ADMINISTRADOR'

  const registerRespaldo = useCallback(
    ({ alcance, clavesIncluidas, tamanoKb, archivo, observaciones }) => {
      let created = null
      respaldosStore.setRecords((prev) => {
        created = normalizeRespaldoItem({
          id: generateSequentialId(prev, 'RSP', 3),
          fechaHora: getCurrentTimestampLabel(),
          usuario: actor,
          alcance,
          clavesIncluidas,
          tamanoKb,
          estado: 'Completado',
          archivo,
          observaciones,
        })
        return [created, ...prev]
      })
      if (created) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Respaldos',
          accion: 'Respaldo',
          entidad: created.id,
          detalle: `Descarga de ${created.alcance} (${created.clavesIncluidas} conjuntos, ${created.tamanoKb} KB).`,
        })
      }
      return created
    },
    [actor, actorRol],
  )

  const registerRestauracion = useCallback(
    ({ archivo, alcance, restoredCount }) => {
      appendAuditLog({
        usuario: actor,
        rol: actorRol,
        modulo: 'Respaldos',
        accion: 'Restauración',
        entidad: archivo || 'Archivo JSON',
        detalle: `Restauración controlada de "${alcance}" (${restoredCount} conjuntos aplicados).`,
      })
    },
    [actor, actorRol],
  )

  return {
    auditoria,
    respaldos,
    registerRespaldo,
    registerRestauracion,
  }
}
