import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'
import personalAcademicoMock from '../../data/personalAcademicoMock.json'

export const GRADOS_ACADEMICOS = [
  'Especialización',
  'Maestría',
  'Doctorado',
  'Postdoctorado',
]

export const PROCEDENCIAS = ['Interno', 'Externo']

export const CONDICIONES_VINCULACION = ['Ordinario', 'Contratado', 'Invitado']

export const PROGRAMAS_POSTGRADO = [
  'Doctorado en Innovaciones Educativas',
  'Doctorado en Ciencias Gerenciales',
  'Maestría en Ciencias Jurídicas',
  'Maestría en Gerencia de Recursos Humanos',
  'Maestría en Gerencia Ambiental',
]

export const ROLES_ACADEMICOS = [
  'Docente',
  'Tutor',
  'Jurado',
  'Miembro de Comité Académico',
]

export const LINEAS_INVESTIGACION_UNEFA = [
  'Innovación y Tecnología Educativa',
  'Gerencia Estratégica y Desarrollo Organizacional',
  'Gestión del Talento Humano',
  'Derecho Público y Constitucional',
  'Gestión y Saneamiento Ambiental',
]

export const CODIGOS_AREA_VENEZUELA = [
  '0412',
  '0414',
  '0424',
  '0416',
  '0426',
  '0276',
]

export const RECAUDOS_EXTERNOS = [
  { key: 'fondoNegroTitulo', label: 'Fondo negro del título' },
  { key: 'sintesisCurricular', label: 'Síntesis curricular' },
  { key: 'copiaCedula', label: 'Copia de cédula' },
  { key: 'declaracionNoParentesco', label: 'Declaración de no parentesco' },
]

const STORAGE_KEY = 'unefa-postgrado-personal-academico-v4'

const EMPTY_RECAUDOS = {
  fondoNegroTitulo: false,
  sintesisCurricular: false,
  copiaCedula: false,
  declaracionNoParentesco: false,
}

function normalizeRecord(record) {
  const isExterno = record.procedencia === 'Externo'
  let rawTelefono = String(record.telefono ?? '').trim()
  if (rawTelefono.startsWith('+58')) {
    rawTelefono = rawTelefono.replace(/^\+58\s*/, '0').trim()
  }

  return {
    id: String(record.id ?? ''),
    cedula: String(record.cedula ?? '').trim(),
    nombres: String(record.nombres ?? '').trim(),
    apellidos: String(record.apellidos ?? '').trim(),
    telefono: rawTelefono,
    correo: String(record.correo ?? '').trim(),
    gradoAcademico: record.gradoAcademico ?? 'Doctorado',
    tituloProfesional: String(record.tituloProfesional ?? '').trim(),
    procedencia: isExterno ? 'Externo' : 'Interno',
    institucionOrigen: isExterno
      ? String(record.institucionOrigen ?? '').trim()
      : '',
    recaudosExterno: isExterno
      ? {
          fondoNegroTitulo: Boolean(record.recaudosExterno?.fondoNegroTitulo),
          sintesisCurricular: Boolean(
            record.recaudosExterno?.sintesisCurricular,
          ),
          copiaCedula: Boolean(record.recaudosExterno?.copiaCedula),
          declaracionNoParentesco: Boolean(
            record.recaudosExterno?.declaracionNoParentesco,
          ),
        }
      : { ...EMPTY_RECAUDOS },
    condicion: record.condicion ?? 'Ordinario',
    disponible: Boolean(record.disponible),
    programas: Array.isArray(record.programas) ? [...record.programas] : [],
    roles: Array.isArray(record.roles) ? [...record.roles] : [],
    lineasInvestigacion: Array.isArray(record.lineasInvestigacion)
      ? record.lineasInvestigacion
          .map((item) => String(item).trim())
          .filter(Boolean)
      : [],
    tutoriasActivas: Number.isFinite(Number(record.tutoriasActivas))
      ? Math.max(0, Number(record.tutoriasActivas))
      : 0,
  }
}

function loadInitialRecords() {
  const fallback = personalAcademicoMock.map(normalizeRecord)
  if (typeof window === 'undefined') return fallback

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback
    return parsed.map(normalizeRecord)
  } catch {
    return fallback
  }
}

let recordsStore = loadInitialRecords()
const listeners = new Set()

function persistStore(nextRecords) {
  recordsStore = nextRecords
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecords))
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return recordsStore
}

function normalizeSearchToken(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function stripCedulaFormatting(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

function generateNextId(records) {
  const maxNumber = records.reduce((max, item) => {
    const match = /^PA-(\d+)$/i.exec(item.id)
    if (!match) return max
    const parsed = Number.parseInt(match[1], 10)
    return Number.isNaN(parsed) ? max : Math.max(max, parsed)
  }, 0)
  return `PA-${String(maxNumber + 1).padStart(3, '0')}`
}

export function getNombreCompleto(person) {
  if (!person) return ''
  return `${person.nombres ?? ''} ${person.apellidos ?? ''}`.trim()
}

export function getApellidosYNombres(person) {
  if (!person) return ''
  const apellidos = String(person.apellidos ?? '').trim()
  const nombres = String(person.nombres ?? '').trim()
  if (apellidos && nombres) return `${apellidos}, ${nombres}`
  return apellidos || nombres || '—'
}

export function formatVinculacion(person) {
  if (!person) return ''
  return `${person.procedencia ?? 'Interno'} · ${person.condicion ?? 'Ordinario'}`
}

export function formatRolesList(roles) {
  if (!Array.isArray(roles) || roles.length === 0) return '—'
  return roles
    .map((rol) => (rol === 'Miembro de Comité Académico' ? 'Comité' : rol))
    .join(', ')
}

export function getRecaudosResumen(person) {
  if (!person || person.procedencia !== 'Externo') {
    return {
      isExterno: false,
      completed: 0,
      total: RECAUDOS_EXTERNOS.length,
      isComplete: true,
    }
  }

  const completed = RECAUDOS_EXTERNOS.filter((item) =>
    Boolean(person.recaudosExterno?.[item.key]),
  ).length

  return {
    isExterno: true,
    completed,
    total: RECAUDOS_EXTERNOS.length,
    isComplete: completed === RECAUDOS_EXTERNOS.length,
  }
}

export function usePersonalAcademico() {
  const personal = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

  const [searchQuery, setSearchQuery] = useState('')
  const [gradoFilter, setGradoFilter] = useState('')
  const [procedenciaFilter, setProcedenciaFilter] = useState('')
  const [rolFilter, setRolFilter] = useState('')

  const filteredPersonal = useMemo(() => {
    const normalizedQuery = normalizeSearchToken(searchQuery)
    const strippedQuery = stripCedulaFormatting(searchQuery)

    return personal.filter((item) => {
      if (gradoFilter && item.gradoAcademico !== gradoFilter) {
        return false
      }
      if (procedenciaFilter && item.procedencia !== procedenciaFilter) {
        return false
      }
      if (rolFilter && !item.roles.includes(rolFilter)) {
        return false
      }

      if (!normalizedQuery) return true

      const fullName = normalizeSearchToken(
        `${item.nombres} ${item.apellidos}`,
      )
      const apellidosNombres = normalizeSearchToken(
        `${item.apellidos} ${item.nombres}`,
      )
      const cedulaText = normalizeSearchToken(item.cedula)
      const cedulaPlain = stripCedulaFormatting(item.cedula)
      const tituloText = normalizeSearchToken(item.tituloProfesional)

      return (
        fullName.includes(normalizedQuery) ||
        apellidosNombres.includes(normalizedQuery) ||
        cedulaText.includes(normalizedQuery) ||
        (strippedQuery !== '' && cedulaPlain.includes(strippedQuery)) ||
        tituloText.includes(normalizedQuery)
      )
    })
  }, [personal, searchQuery, gradoFilter, procedenciaFilter, rolFilter])

  const stats = useMemo(() => {
    const total = personal.length
    const doctores = personal.filter(
      (item) =>
        item.gradoAcademico === 'Doctorado' ||
        item.gradoAcademico === 'Postdoctorado',
    ).length
    const magisteres = personal.filter(
      (item) => item.gradoAcademico === 'Maestría',
    ).length
    const externos = personal.filter(
      (item) => item.procedencia === 'Externo',
    ).length
    const disponibles = personal.filter((item) => item.disponible).length

    return {
      total,
      doctores,
      magisteres,
      externos,
      disponibles,
    }
  }, [personal])

  const addPersonal = useCallback((nuevoRegistro) => {
    const id = generateNextId(recordsStore)
    const created = normalizeRecord({
      ...nuevoRegistro,
      id,
      tutoriasActivas: nuevoRegistro.tutoriasActivas ?? 0,
    })
    persistStore([created, ...recordsStore])
    return created
  }, [])

  const updatePersonal = useCallback((id, datosActualizados) => {
    let updatedRecord = null
    const nextRecords = recordsStore.map((item) => {
      if (item.id !== id) return item
      updatedRecord = normalizeRecord({
        ...item,
        ...datosActualizados,
        id: item.id,
      })
      return updatedRecord
    })

    if (updatedRecord) {
      persistStore(nextRecords)
    }
    return updatedRecord
  }, [])

  const toggleDisponibilidad = useCallback((id) => {
    const nextRecords = recordsStore.map((item) =>
      item.id === id ? { ...item, disponible: !item.disponible } : item,
    )
    persistStore(nextRecords)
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
