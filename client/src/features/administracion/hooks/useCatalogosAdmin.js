import { useCallback, useSyncExternalStore } from 'react'
import { generateSequentialId } from '../../../utils/personFormatters'
import { useAuth } from '../../auth/hooks/useAuth'
import {
  normalizeEstadoProceso,
  normalizePeriodo,
  normalizePrograma,
} from '../utils/administracionNormalizer'
import {
  appendAuditLog,
  estadosProcesoStore,
  periodosStore,
  programasStore,
} from './administracionStores'

export function useCatalogosAdmin() {
  const { user } = useAuth()
  const programas = useSyncExternalStore(
    programasStore.subscribe,
    programasStore.getSnapshot,
  )
  const periodos = useSyncExternalStore(
    periodosStore.subscribe,
    periodosStore.getSnapshot,
  )
  const estadosProceso = useSyncExternalStore(
    estadosProcesoStore.subscribe,
    estadosProcesoStore.getSnapshot,
  )

  const actor = user?.usuario ?? 'sistema'
  const actorRol = user?.rol ?? 'ADMINISTRADOR'

  const addPrograma = useCallback(
    (payload) => {
      let created = null
      programasStore.setRecords((prev) => {
        created = normalizePrograma({
          ...payload,
          id: generateSequentialId(prev, 'PRG', 3),
        })
        return [...prev, created]
      })
      if (created) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Programas y Catálogos',
          accion: 'Creación',
          entidad: `Programa ${created.codigo}`,
          detalle: `Registro del programa "${created.nombre}" (${created.nivel}, ${created.ucMinimas} unidades de crédito).`,
        })
      }
      return created
    },
    [actor, actorRol],
  )

  const updatePrograma = useCallback(
    (id, payload) => {
      let updated = null
      programasStore.setRecords((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item
          updated = normalizePrograma({ ...item, ...payload, id })
          return updated
        }),
      )
      if (updated) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Programas y Catálogos',
          accion: 'Actualización',
          entidad: `Programa ${updated.codigo}`,
          detalle: `Actualización de datos del programa "${updated.nombre}" (coordinación: ${updated.coordinador}).`,
        })
      }
    },
    [actor, actorRol],
  )

  const toggleProgramaEstado = useCallback(
    (id) => {
      let target = null
      programasStore.setRecords((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item
          const nextEstado = item.estado === 'Activo' ? 'Inactivo' : 'Activo'
          target = { ...item, estado: nextEstado }
          return target
        }),
      )
      if (target) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Programas y Catálogos',
          accion: 'Cambio de Estado',
          entidad: `Programa ${target.codigo}`,
          detalle: `Estado del programa "${target.nombre}" cambiado a ${target.estado}.`,
        })
      }
    },
    [actor, actorRol],
  )

  const addPeriodo = useCallback(
    (payload) => {
      let created = null
      periodosStore.setRecords((prev) => {
        created = normalizePeriodo({
          ...payload,
          id: generateSequentialId(prev, 'PER', 3),
        })
        return [created, ...prev]
      })
      if (created) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Programas y Catálogos',
          accion: 'Creación',
          entidad: `Período ${created.codigo}`,
          detalle: `Registro de ${created.nombre} (${created.cohorte}) con estado ${created.estado}.`,
        })
      }
      return created
    },
    [actor, actorRol],
  )

  const updatePeriodo = useCallback(
    (id, payload) => {
      let updated = null
      periodosStore.setRecords((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item
          updated = normalizePeriodo({ ...item, ...payload, id })
          return updated
        }),
      )
      if (updated) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Programas y Catálogos',
          accion: 'Actualización',
          entidad: `Período ${updated.codigo}`,
          detalle: `Actualización de configuración del período ${updated.codigo} (${updated.estado}).`,
        })
      }
    },
    [actor, actorRol],
  )

  const updateEstadoProceso = useCallback(
    (id, payload) => {
      let updated = null
      estadosProcesoStore.setRecords((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item
          updated = normalizeEstadoProceso({ ...item, ...payload, id })
          return updated
        }),
      )
      if (updated) {
        appendAuditLog({
          usuario: actor,
          rol: actorRol,
          modulo: 'Programas y Catálogos',
          accion: 'Actualización',
          entidad: `Estados · ${updated.proceso}`,
          detalle: `Se definieron ${updated.estados.length} estados válidos y ${updated.rolesAutorizados.length} roles autorizados.`,
        })
      }
    },
    [actor, actorRol],
  )

  return {
    programas,
    periodos,
    estadosProceso,
    addPrograma,
    updatePrograma,
    toggleProgramaEstado,
    addPeriodo,
    updatePeriodo,
    updateEstadoProceso,
  }
}
