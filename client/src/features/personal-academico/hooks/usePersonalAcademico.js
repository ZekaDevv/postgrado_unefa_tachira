import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'
import { createLocalStore } from '../../../utils/createLocalStore'
import { generateSequentialId } from '../../../utils/personFormatters'
import personalAcademicoMock from '../data/personalAcademicoMock.json'
import { normalizePersonalRecord } from '../utils/personalAcademicoNormalizer'
import {
  computePersonalStats,
  filterPersonalRecords,
} from '../utils/personalAcademicoSelectors'

export {
  CODIGOS_AREA_VENEZUELA,
  CONDICIONES_VINCULACION,
  GRADOS_ACADEMICOS,
  LINEAS_INVESTIGACION_UNEFA,
  PROCEDENCIAS,
  PROGRAMAS_POSTGRADO,
  RECAUDOS_EXTERNOS,
  ROLES_ACADEMICOS,
} from '../constants/personalAcademicoConstants'

export {
  formatRolesList,
  formatVinculacion,
  getApellidosYNombres,
  getNombreCompleto,
  getRecaudosResumen,
} from '../utils/personalAcademicoSelectors'

const STORAGE_KEY = 'unefa-postgrado-personal-academico-v4'

const personalStore = createLocalStore({
  storageKey: STORAGE_KEY,
  initialData: personalAcademicoMock,
  normalize: normalizePersonalRecord,
})

export function usePersonalAcademico() {
  const personal = useSyncExternalStore(
    personalStore.subscribe,
    personalStore.getSnapshot,
    personalStore.getSnapshot,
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
  }
}
