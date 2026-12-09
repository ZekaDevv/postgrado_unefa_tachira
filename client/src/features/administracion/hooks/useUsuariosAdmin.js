import { useCallback, useSyncExternalStore } from 'react'
import { generateSequentialId } from '../../../utils/personFormatters'
import { useAuth } from '../../auth/hooks/useAuth'
import {
  MATRIZ_PERMISOS_INICIAL,
  MODULOS_PERMISOS,
  ROL_LABELS,
} from '../constants/administracionConstants'
import { normalizeUsuarioAdmin } from '../utils/administracionNormalizer'
import {
  appendAuditLog,
  permisosStore,
  usuariosStore,
} from './administracionStores'

export function useUsuariosAdmin() {
  const { user } = useAuth()
  const usuarios = useSyncExternalStore(
    usuariosStore.subscribe,
    usuariosStore.getSnapshot,
  )
  const matrizPermisos = useSyncExternalStore(
    permisosStore.subscribe,
    permisosStore.getSnapshot,
  )

  const actor = user?.usuario ?? 'sistema'
  const actorRol = user?.rol ?? 'ADMINISTRADOR'

  const addUsuario = useCallback(
    (payload) => {
      let created = null
      usuariosStore.setRecords((prev) => {
        created = normalizeUsuarioAdmin({
          ...payload,
          id: generateSequentialId(prev, 'USR', 3),
          ultimoAcceso: 'Sin registro',
        })
        return [...prev, created]
      })
      if (created) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Usuarios y Permisos',
          accion: 'Creación',
          entidad: `${created.id} (${created.usuario})`,
          detalle: `Registro de cuenta con rol ${ROL_LABELS[created.rol] ?? created.rol}.`,
        })
      }
      return created
    },
    [actor, actorRol],
  )

  const updateUsuario = useCallback(
    (id, payload) => {
      let updated = null
      usuariosStore.setRecords((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item
          updated = normalizeUsuarioAdmin({ ...item, ...payload, id })
          return updated
        }),
      )
      if (updated) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Usuarios y Permisos',
          accion: 'Actualización',
          entidad: `${updated.id} (${updated.usuario})`,
          detalle: `Actualización de datos y rol (${ROL_LABELS[updated.rol] ?? updated.rol}).`,
        })
      }
    },
    [actor, actorRol],
  )

  const toggleUsuarioActivo = useCallback(
    (id) => {
      let updated = null
      usuariosStore.setRecords((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item
          updated = { ...item, activo: !item.activo }
          return updated
        }),
      )
      if (updated) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Usuarios y Permisos',
          accion: 'Cambio de Estado',
          entidad: `${updated.id} (${updated.usuario})`,
          detalle: updated.activo
            ? 'Reactivación de acceso institucional al sistema.'
            : 'Desactivación temporal de acceso institucional al sistema.',
        })
      }
    },
    [actor, actorRol],
  )

  const togglePermisoRol = useCallback(
    (rolId, moduloId, accionId) => {
      let nextValue = false
      permisosStore.setRecords((prev) =>
        prev.map((entry) => {
          if (entry.rolId !== rolId) return entry
          const modPermisos = entry.permisos[moduloId] ?? {}
          nextValue = !modPermisos[accionId]
          return {
            ...entry,
            permisos: {
              ...entry.permisos,
              [moduloId]: {
                ...modPermisos,
                [accionId]: nextValue,
              },
            },
          }
        }),
      )
      const modLabel =
        MODULOS_PERMISOS.find((m) => m.id === moduloId)?.label ?? moduloId
      appendAuditLog({
        usuario: actor,
        rol: actorRol,
        modulo: 'Usuarios y Permisos',
        accion: 'Permisos',
        entidad: `Rol ${ROL_LABELS[rolId] ?? rolId}`,
        detalle: `${nextValue ? 'Habilitado' : 'Revocado'} permiso "${accionId}" en ${modLabel}.`,
      })
    },
    [actor, actorRol],
  )

  const saveMatrizPermisos = useCallback(
    (nextMatriz, rolLabel) => {
      permisosStore.setRecords(nextMatriz)
      appendAuditLog({
        usuario: actor,
        rol: actorRol,
        modulo: 'Usuarios y Permisos',
        accion: 'Permisos',
        entidad: rolLabel ? `Rol ${rolLabel}` : 'Matriz de Permisos',
        detalle: rolLabel
          ? `Actualización de permisos guardada para el rol ${rolLabel}.`
          : 'Actualización guardada en la matriz de permisos del sistema.',
      })
    },
    [actor, actorRol],
  )

  const resetMatrizPermisos = useCallback(() => {
    permisosStore.setRecords(MATRIZ_PERMISOS_INICIAL)
    appendAuditLog({
      usuario: actor,
      rol: actorRol,
      modulo: 'Usuarios y Permisos',
      accion: 'Permisos',
      entidad: 'Matriz de Permisos',
      detalle:
        'Restablecimiento de la matriz de permisos a la configuración institucional base.',
    })
  }, [actor, actorRol])

  return {
    usuarios,
    matrizPermisos,
    addUsuario,
    updateUsuario,
    toggleUsuarioActivo,
    togglePermisoRol,
    saveMatrizPermisos,
    resetMatrizPermisos,
  }
}
