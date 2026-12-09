export const NIVELES_PROGRAMA = [
  'Doctorado',
  'Maestría',
  'Especialización',
  'Especialización Técnica',
  'Diplomado',
]

export const ESTADOS_PROGRAMA = ['Activo', 'Inactivo']

export const ESTADOS_PERIODO = ['Activo', 'Planificado', 'Cerrado']

export const ROLES_SISTEMA = [
  {
    id: 'ADMINISTRADOR',
    label: 'Administrador',
    descripcion: 'Gestión integral de configuración, usuarios y respaldos.',
  },
  {
    id: 'DECANO',
    label: 'Decano',
    descripcion: 'Supervisión estratégica, aprobaciones institucionales y consultas.',
  },
  {
    id: 'JEFE_POSTGRADO',
    label: 'Jefe del Área de Postgrado',
    descripcion: 'Dirección general de programas, comités, trámites y auditoría.',
  },
  {
    id: 'JEFE_ACADEMICO',
    label: 'Jefe Académico',
    descripcion: 'Control de oferta académica, carga docente, investigación y actas.',
  },
  {
    id: 'JEFE_GESTION_EDUCATIVA',
    label: 'Jefe de Gestión Educativa',
    descripcion: 'Seguimiento de admisión, trayectoria, expedientes y trámites.',
  },
  {
    id: 'COORDINADOR_PROGRAMA',
    label: 'Coordinador de Programa',
    descripcion: 'Gestión operativa de su programa asignado, tutorías y seguimiento.',
  },
]

export const ROL_LABELS = Object.fromEntries(
  ROLES_SISTEMA.map((rol) => [rol.id, rol.label]),
)

export const MODULOS_PERMISOS = [
  { id: 'participantes', label: 'Participantes' },
  { id: 'programacion', label: 'Programación Académica' },
  { id: 'investigacion', label: 'Investigación y Tesis' },
  { id: 'personal-academico', label: 'Personal Académico' },
  { id: 'tramites', label: 'Trámites y Expedientes' },
  { id: 'planificacion', label: 'Planificación y Compromisos' },
  { id: 'administracion', label: 'Administración y Catálogos' },
]

export const ACCIONES_PERMISO = [
  { id: 'consultar', label: 'Consultar' },
  { id: 'gestionar', label: 'Registrar y Editar' },
  { id: 'aprobar', label: 'Aprobar y Validar' },
  { id: 'exportar', label: 'Exportar y Respaldar' },
]

export const MATRIZ_PERMISOS_INICIAL = [
  {
    rolId: 'ADMINISTRADOR',
    permisos: {
      participantes: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      programacion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      investigacion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      'personal-academico': { consultar: true, gestionar: true, aprobar: true, exportar: true },
      tramites: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      planificacion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      administracion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
    },
  },
  {
    rolId: 'DECANO',
    permisos: {
      participantes: { consultar: true, gestionar: false, aprobar: true, exportar: true },
      programacion: { consultar: true, gestionar: false, aprobar: true, exportar: true },
      investigacion: { consultar: true, gestionar: false, aprobar: true, exportar: true },
      'personal-academico': { consultar: true, gestionar: false, aprobar: true, exportar: true },
      tramites: { consultar: true, gestionar: false, aprobar: true, exportar: true },
      planificacion: { consultar: true, gestionar: false, aprobar: true, exportar: true },
      administracion: { consultar: true, gestionar: false, aprobar: true, exportar: true },
    },
  },
  {
    rolId: 'JEFE_POSTGRADO',
    permisos: {
      participantes: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      programacion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      investigacion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      'personal-academico': { consultar: true, gestionar: true, aprobar: true, exportar: true },
      tramites: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      planificacion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      administracion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
    },
  },
  {
    rolId: 'JEFE_ACADEMICO',
    permisos: {
      participantes: { consultar: true, gestionar: true, aprobar: false, exportar: true },
      programacion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      investigacion: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      'personal-academico': { consultar: true, gestionar: true, aprobar: true, exportar: true },
      tramites: { consultar: true, gestionar: true, aprobar: false, exportar: true },
      planificacion: { consultar: true, gestionar: true, aprobar: false, exportar: true },
      administracion: { consultar: true, gestionar: false, aprobar: false, exportar: false },
    },
  },
  {
    rolId: 'JEFE_GESTION_EDUCATIVA',
    permisos: {
      participantes: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      programacion: { consultar: true, gestionar: true, aprobar: false, exportar: true },
      investigacion: { consultar: true, gestionar: false, aprobar: false, exportar: true },
      'personal-academico': { consultar: true, gestionar: false, aprobar: false, exportar: false },
      tramites: { consultar: true, gestionar: true, aprobar: true, exportar: true },
      planificacion: { consultar: true, gestionar: true, aprobar: false, exportar: true },
      administracion: { consultar: true, gestionar: false, aprobar: false, exportar: false },
    },
  },
  {
    rolId: 'COORDINADOR_PROGRAMA',
    permisos: {
      participantes: { consultar: true, gestionar: true, aprobar: false, exportar: true },
      programacion: { consultar: true, gestionar: true, aprobar: false, exportar: true },
      investigacion: { consultar: true, gestionar: true, aprobar: false, exportar: true },
      'personal-academico': { consultar: true, gestionar: false, aprobar: false, exportar: false },
      tramites: { consultar: true, gestionar: true, aprobar: false, exportar: true },
      planificacion: { consultar: true, gestionar: true, aprobar: false, exportar: false },
      administracion: { consultar: false, gestionar: false, aprobar: false, exportar: false },
    },
  },
]

export const MODULOS_AUDITORIA = [
  'Programas y Catálogos',
  'Usuarios y Permisos',
  'Respaldos',
  'Participantes',
  'Personal Académico',
  'Planificación',
  'Trámites',
]

export const TIPOS_ACCION_AUDITORIA = [
  'Creación',
  'Actualización',
  'Cambio de Estado',
  'Permisos',
  'Respaldo',
  'Restauración',
]

export const RESULTADOS_AUDITORIA = ['Exitoso', 'Advertencia', 'Denegado']

export const ALCANCES_RESPALDO = [
  'Respaldo Integral del Sistema',
  'Catálogos y Configuración',
  'Usuarios, Permisos y Auditoría',
]

export const ADMIN_STORAGE_KEYS = {
  programas: 'unefa-postgrado-admin-programas-v1',
  periodos: 'unefa-postgrado-admin-periodos-v1',
  estadosProceso: 'unefa-postgrado-admin-estados-proceso-v1',
  usuarios: 'unefa-postgrado-admin-usuarios-v1',
  permisos: 'unefa-postgrado-admin-permisos-v1',
  auditoria: 'unefa-postgrado-admin-auditoria-v1',
  respaldos: 'unefa-postgrado-admin-respaldos-v1',
}
