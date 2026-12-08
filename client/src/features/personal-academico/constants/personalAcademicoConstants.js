export const GRADOS_ACADEMICOS = [
  'Especialización',
  'Maestría',
  'Doctorado',
  'Postdoctorado',
]

export const JERARQUIA_GRADOS_ACADEMICOS = {
  Especialización: 1,
  Maestría: 2,
  Doctorado: 3,
  Postdoctorado: 4,
}

export const PROCEDENCIAS = ['Interno', 'Externo']

export const CONDICIONES_VINCULACION = ['Ordinario', 'Contratado', 'Invitado']

export const PROGRAMAS_POSTGRADO = [
  'Doctorado en Innovaciones Educativas',
  'Doctorado en Ciencias Gerenciales',
  'Maestría en Ciencias Jurídicas',
  'Maestría en Gerencia Ambiental',
  'Maestría en Gerencia de Recursos Humanos',
]

export const ROLES_ACADEMICOS = [
  'Docente',
  'Tutor',
  'Jurado',
  'Miembro de Comité Académico',
]

export const LINEAS_INVESTIGACION_UNEFA = [
  'Innovación y Tecnología Educativa',
  'Currículo, Didáctica y Gestión del Conocimiento',
  'Gerencia Estratégica y Desarrollo Organizacional',
  'Seguridad, Defensa Integral y Políticas Públicas',
  'Derecho Público y Constitucional',
  'Derecho Administrativo y Militar',
  'Gestión y Saneamiento Ambiental',
  'Desarrollo Sustentable y Ordenamiento Territorial',
  'Gestión del Talento Humano',
  'Comportamiento Organizacional y Liderazgo',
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

export const EMPTY_RECAUDOS_EXTERNOS = {
  fondoNegroTitulo: false,
  sintesisCurricular: false,
  copiaCedula: false,
  declaracionNoParentesco: false,
}

export const PERSONAL_EXPORT_COLUMNS = [
  { id: 'cedula', label: 'Cédula', defaultChecked: true },
  { id: 'nombre', label: 'Apellidos y Nombres', defaultChecked: true },
  { id: 'gradoAcademico', label: 'Grado Académico', defaultChecked: true },
  {
    id: 'tituloProfesional',
    label: 'Título Profesional',
    defaultChecked: true,
  },
  { id: 'vinculacion', label: 'Vinculación', defaultChecked: true },
  { id: 'roles', label: 'Roles Habilitados', defaultChecked: true },
  { id: 'programas', label: 'Programas Adscritos', defaultChecked: false },
  { id: 'contacto', label: 'Teléfono y Correo', defaultChecked: false },
  { id: 'tutoriasActivas', label: 'Tutorías Activas', defaultChecked: false },
]

export const UNIDADES_CURRICULARES_CATALOGO = [
  {
    codigo: 'DIE-801',
    nombre: 'Epistemología de la Investigación Educativa',
    programa: 'Doctorado en Innovaciones Educativas',
  },
  {
    codigo: 'DIE-802',
    nombre: 'Seminario de Innovación y Tecnología Educativa',
    programa: 'Doctorado en Innovaciones Educativas',
  },
  {
    codigo: 'DIE-803',
    nombre: 'Seminario de Tesis Doctoral I',
    programa: 'Doctorado en Innovaciones Educativas',
  },
  {
    codigo: 'DIE-804',
    nombre: 'Currículo, Didáctica y Gestión del Conocimiento',
    programa: 'Doctorado en Innovaciones Educativas',
  },
  {
    codigo: 'DCG-801',
    nombre: 'Pensamiento Gerencial Contemporáneo',
    programa: 'Doctorado en Ciencias Gerenciales',
  },
  {
    codigo: 'DCG-802',
    nombre: 'Seminario de Gerencia Estratégica Avanzada',
    programa: 'Doctorado en Ciencias Gerenciales',
  },
  {
    codigo: 'DCG-803',
    nombre: 'Seminario de Tesis Doctoral II',
    programa: 'Doctorado en Ciencias Gerenciales',
  },
  {
    codigo: 'DCG-804',
    nombre: 'Políticas Públicas y Seguridad Estratégica',
    programa: 'Doctorado en Ciencias Gerenciales',
  },
  {
    codigo: 'MCJ-701',
    nombre: 'Derecho Constitucional y Garantías Procesales',
    programa: 'Maestría en Ciencias Jurídicas',
  },
  {
    codigo: 'MCJ-702',
    nombre: 'Seminario de Investigación Jurídica',
    programa: 'Maestría en Ciencias Jurídicas',
  },
  {
    codigo: 'MCJ-703',
    nombre: 'Derecho Administrativo y Contencioso',
    programa: 'Maestría en Ciencias Jurídicas',
  },
  {
    codigo: 'MCJ-704',
    nombre: 'Seminario de Trabajo de Grado Jurídico',
    programa: 'Maestría en Ciencias Jurídicas',
  },
  {
    codigo: 'MGA-701',
    nombre: 'Gestión Integral y Saneamiento Ambiental',
    programa: 'Maestría en Gerencia Ambiental',
  },
  {
    codigo: 'MGA-702',
    nombre: 'Seminario de Evaluación de Impacto Ambiental',
    programa: 'Maestría en Gerencia Ambiental',
  },
  {
    codigo: 'MGA-703',
    nombre: 'Legislación y Política Ambiental Venezolana',
    programa: 'Maestría en Gerencia Ambiental',
  },
  {
    codigo: 'MGA-704',
    nombre: 'Ordenamiento Territorial y Cuencas Hidrográficas',
    programa: 'Maestría en Gerencia Ambiental',
  },
  {
    codigo: 'MRH-701',
    nombre: 'Gestión Estratégica del Talento Humano',
    programa: 'Maestría en Gerencia de Recursos Humanos',
  },
  {
    codigo: 'MRH-702',
    nombre: 'Seminario de Comportamiento Organizacional',
    programa: 'Maestría en Gerencia de Recursos Humanos',
  },
  {
    codigo: 'MRH-703',
    nombre: 'Derecho Laboral y Seguridad Social',
    programa: 'Maestría en Gerencia de Recursos Humanos',
  },
  {
    codigo: 'MRH-704',
    nombre: 'Compensación y Evaluación del Desempeño',
    programa: 'Maestría en Gerencia de Recursos Humanos',
  },
]

export const CARGOS_COMITE_ART56 = [
  { key: 'coordinadorId', label: 'Coordinador del Programa' },
  { key: 'principal1Id', label: 'Miembro Principal 1' },
  { key: 'principal2Id', label: 'Miembro Principal 2' },
]

export const COMITES_INICIALES = {
  'Doctorado en Innovaciones Educativas': {
    coordinadorId: 'PA-001',
    principal1Id: 'PA-006',
    principal2Id: 'PA-013',
  },
  'Doctorado en Ciencias Gerenciales': {
    coordinadorId: 'PA-002',
    principal1Id: 'PA-004',
    principal2Id: 'PA-012',
  },
  'Maestría en Ciencias Jurídicas': {
    coordinadorId: 'PA-003',
    principal1Id: 'PA-017',
    principal2Id: 'PA-018',
  },
  'Maestría en Gerencia Ambiental': {
    coordinadorId: 'PA-005',
    principal1Id: 'PA-009',
    principal2Id: 'PA-020',
  },
  'Maestría en Gerencia de Recursos Humanos': {
    coordinadorId: 'PA-004',
    principal1Id: 'PA-007',
    principal2Id: 'PA-023',
  },
}
