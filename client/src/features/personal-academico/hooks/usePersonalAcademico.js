import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'
import { createLocalStore } from '../../../utils/createLocalStore'
import { generateSequentialId } from '../../../utils/personFormatters'
import {
  COMITES_INICIALES,
  PROGRAMAS_POSTGRADO,
} from '../constants/personalAcademicoConstants'
import personalAcademicoMock from '../data/personalAcademicoMock.json'
import { normalizePersonalRecord } from '../utils/personalAcademicoNormalizer'
import {
  computePersonalStats,
  filterPersonalRecords,
} from '../utils/personalAcademicoSelectors'

export {
  CARGOS_COMITE_ART56,
  CODIGOS_AREA_VENEZUELA,
  CONDICIONES_VINCULACION,
  GRADOS_ACADEMICOS,
  JERARQUIA_GRADOS_ACADEMICOS,
  LINEAS_INVESTIGACION_UNEFA,
  PROCEDENCIAS,
  PROGRAMAS_POSTGRADO,
  RECAUDOS_EXTERNOS,
  ROLES_ACADEMICOS,
  UNIDADES_CURRICULARES_CATALOGO,
} from '../constants/personalAcademicoConstants'

export {
  formatRolesList,
  formatVinculacion,
  getApellidosYNombres,
  getNombreCompleto,
  getProgramaNivel,
  getRecaudosResumen,
  getTrabajosDocenteInvestigacion,
  isGradoAptoParaPrograma,
} from '../utils/personalAcademicoSelectors'

const STORAGE_KEY = 'unefa-postgrado-personal-academico-v5'
const STORAGE_KEY_COMITES = 'unefa-postgrado-comites-academicos-v1'

const personalStore = createLocalStore({
  storageKey: STORAGE_KEY,
  initialData: personalAcademicoMock,
  normalize: normalizePersonalRecord,
})

function buildInitialComitesList() {
  return PROGRAMAS_POSTGRADO.map((programa) => ({
    programa,
    coordinadorId: COMITES_INICIALES[programa]?.coordinadorId ?? '',
    principal1Id: COMITES_INICIALES[programa]?.principal1Id ?? '',
    principal2Id: COMITES_INICIALES[programa]?.principal2Id ?? '',
  }))
}

function normalizeComiteItem(item) {
  return {
    programa: String(item?.programa ?? '').trim(),
    coordinadorId: String(item?.coordinadorId ?? '').trim(),
    principal1Id: String(item?.principal1Id ?? '').trim(),
    principal2Id: String(item?.principal2Id ?? '').trim(),
  }
}

const comitesStore = createLocalStore({
  storageKey: STORAGE_KEY_COMITES,
  initialData: buildInitialComitesList(),
  normalize: normalizeComiteItem,
})

export function usePersonalAcademico() {
  const personal = useSyncExternalStore(
    personalStore.subscribe,
    personalStore.getSnapshot,
    personalStore.getSnapshot,
  )

  const comites = useSyncExternalStore(
    comitesStore.subscribe,
    comitesStore.getSnapshot,
    comitesStore.getSnapshot,
  )

  const [searchQuery, setSearchQuery] = useState('')
  const [gradoFilter, setGradoFilter] = useState('')
  const [procedenciaFilter, setProcedenciaFilter] = useState('')
  const [rolFilter, setRolFilter] = useState('')

  const filteredPersonal = useMemo(
    () =>
      filterPersonalRecords(personal, {
        searchQuery,
        gradoFilter,
        procedenciaFilter,
        rolFilter,
      }),
    [personal, searchQuery, gradoFilter, procedenciaFilter, rolFilter],
  )

  const stats = useMemo(() => computePersonalStats(personal), [personal])

  const addPersonal = useCallback((nuevoRegistro) => {
    const current = personalStore.getSnapshot()
    const id = generateSequentialId(current, 'PA')
    const created = normalizePersonalRecord({
      ...nuevoRegistro,
      id,
      tutoriasActivas: nuevoRegistro.tutoriasActivas ?? 0,
    })
    personalStore.setRecords([created, ...current])
    return created
  }, [])

  const updatePersonal = useCallback((id, datosActualizados) => {
    let updatedRecord = null
    const current = personalStore.getSnapshot()
    const nextRecords = current.map((item) => {
      if (item.id !== id) return item
      updatedRecord = normalizePersonalRecord({
        ...item,
        ...datosActualizados,
        id: item.id,
      })
      return updatedRecord
    })
    if (updatedRecord) {
      personalStore.setRecords(nextRecords)
    }
    return updatedRecord
  }, [])

  const toggleDisponibilidad = useCallback((id) => {
    personalStore.setRecords((records) =>
      records.map((item) =>
        item.id === id ? { ...item, disponible: !item.disponible } : item,
      ),
    )
  }, [])

  const assignUnidadCurricular = useCallback((personalId, unidad) => {
    personalStore.setRecords((records) =>
      records.map((item) => {
        if (item.id !== personalId) return item
        const alreadyExists = item.unidadesCurriculares.some(
          (u) =>
            (u.codigo && unidad.codigo && u.codigo === unidad.codigo) ||
            u.nombre.toLowerCase() === unidad.nombre.toLowerCase(),
        )
        if (alreadyExists) return item
        const nextUnidad = {
          id: unidad.codigo || `UC-${Date.now()}`,
          codigo: unidad.codigo ?? '',
          nombre: unidad.nombre,
          programa: unidad.programa ?? '',
          periodo: unidad.periodo ?? '2026-II',
        }
        return {
          ...item,
          unidadesCurriculares: [...item.unidadesCurriculares, nextUnidad],
        }
      }),
    )
  }, [])

  const removeUnidadCurricular = useCallback((personalId, unidadId) => {
    personalStore.setRecords((records) =>
      records.map((item) => {
        if (item.id !== personalId) return item
        return {
          ...item,
          unidadesCurriculares: item.unidadesCurriculares.filter(
            (u) => u.id !== unidadId,
          ),
        }
      }),
    )
  }, [])

  const updateComitePrograma = useCallback((programa, payload) => {
    comitesStore.setRecords((records) =>
      records.map((comite) =>
        comite.programa === programa
          ? normalizeComiteItem({ ...comite, ...payload, programa })
          : comite,
      ),
    )
  }, [])

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setGradoFilter('')
    setProcedenciaFilter('')
    setRolFilter('')
  }, [])

  const hasActiveFilters = Boolean(
    searchQuery.trim() || gradoFilter || procedenciaFilter || rolFilter,
  )

  return {
    personal,
    filteredPersonal,
    comites,
    stats,
    searchQuery,
    setSearchQuery,
    gradoFilter,
    setGradoFilter,
    procedenciaFilter,
    setProcedenciaFilter,
    rolFilter,
    setRolFilter,
    hasActiveFilters,
    resetFilters,
    addPersonal,
    updatePersonal,
    toggleDisponibilidad,
    toggleEstado: toggleDisponibilidad,
    assignUnidadCurricular,
    removeUnidadCurricular,
    updateComitePrograma,
  }
}
