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
