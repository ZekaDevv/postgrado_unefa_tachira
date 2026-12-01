export const PROGRAMAS_CATALOGO = [
  {
    id: 'DIE',
    nombre: 'Doctorado en Innovaciones Educativas',
    nivel: 'Doctorado',
    ucMinimas: 45,
  },
  {
    id: 'DCG',
    nombre: 'Doctorado en Ciencias Gerenciales',
    nivel: 'Doctorado',
    ucMinimas: 45,
  },
  {
    id: 'MCJ',
    nombre: 'Maestría en Ciencias Jurídicas',
    nivel: 'Maestría',
    ucMinimas: 24,
  },
  {
    id: 'MGRH',
    nombre: 'Maestría en Gerencia de Recursos Humanos',
    nivel: 'Maestría',
    ucMinimas: 24,
  },
  {
    id: 'MGA',
    nombre: 'Maestría en Gerencia Ambiental',
    nivel: 'Maestría',
    ucMinimas: 24,
  },
]

export const TERMINOS_CATALOGO = [1, 2, 3, 4, 5, 6]

/** Aulas físicas disponibles identificadas únicamente por numeración entera */
export const AULAS_PRESET_NUMEROS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

export const ESTADOS_PERIODO = [
  'Planificado',
  'En Curso',
  'Cierre de Actas',
  'Cerrado',
]

export const ESTADOS_COHORTE = [
  'Abierta a Admisión',
  'En Escolaridad',
  'En Prosecución',
  'Cerrada',
]

export const ESTADOS_SECCION = ['Ofertada', 'En Curso', 'Suspendida', 'Cerrada']

export const DIA_OFERTA = 'Sábado'

/** Jerarquía numérica para verificar grado docente respecto al nivel del programa */
export const JERARQUIA_GRADOS = {
  Especialización: 1,
  Maestría: 2,
  Doctorado: 3,
  Postdoctorado: 4,
}

export const COBERTURA_OFERTA_FILTERS = [
  { value: '', label: 'Todas' },
  { value: 'con_secciones', label: 'Con secciones' },
  { value: 'sin_secciones', label: 'Sin secciones' },
]
