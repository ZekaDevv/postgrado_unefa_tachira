import {
  Briefcase,
  CalendarRange,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Home,
  LayoutDashboard,
  Settings,
  SlidersHorizontal,
  User,
  Users,
} from 'lucide-react'

export const PARTICIPANTES_PATHS = {
  base: '/participantes',
  admisionIngreso: '/participantes/admision-ingreso',
  trayectoriaAcademica: '/participantes/trayectoria-academica',
  movimientosEgreso: '/participantes/movimientos-egreso',
}

export const PERSONAL_ACADEMICO_PATHS = {
  base: '/personal-academico',
  directorio: '/personal-academico/directorio',
  asignacionesCarga: '/personal-academico/asignaciones-carga',
  comitesAcademicos: '/personal-academico/comites-academicos',
}

export const INVESTIGACION_PATHS = {
  base: '/investigacion',
  proyectosLineas: '/investigacion/proyectos-lineas',
  entrevistasRevisiones: '/investigacion/entrevistas-revisiones',
  defensasVeredictos: '/investigacion/defensas-veredictos',
}

export const PANEL_CONTROL_PATHS = {
  base: '/panel-control',
  resumenEjecutivo: '/panel-control/resumen-ejecutivo',
  alertasConsultas: '/panel-control/alertas-consultas',
}

export const PROGRAMACION_PATHS = {
  base: '/programacion',
  periodosOferta: '/programacion/periodos-oferta',
  ejecucionActas: '/programacion/ejecucion-actas',
}

export const ADMINISTRACION_PATHS = {
  base: '/administracion',
  programasCatalogos: '/administracion/programas-catalogos',
  usuariosPermisos: '/administracion/usuarios-permisos',
  auditoriaRespaldos: '/administracion/auditoria-respaldos',
}

export const PLANIFICACION_PATHS = {
  base: '/planificacion',
  calendarioMaestro: '/planificacion/calendario-maestro',
  compromisosAcuerdos: '/planificacion/compromisos-acuerdos',
}

export const NAVIGATION_ITEMS = [
  {
    id: 'inicio',
    label: 'Inicio',
    icon: Home,
    path: '/inicio',
  },
  {
    id: 'panel-control',
    label: 'Panel de Control',
    icon: LayoutDashboard,
    children: [
      {
        id: 'panel-resumen-ejecutivo',
        label: 'Resumen Ejecutivo',
        path: PANEL_CONTROL_PATHS.resumenEjecutivo,
      },
      {
        id: 'panel-alertas-consultas',
        label: 'Alertas y Consultas',
        path: PANEL_CONTROL_PATHS.alertasConsultas,
      },
    ],
  },
  {
    id: 'participantes',
    label: 'Participantes',
    icon: Users,
    children: [
      {
        id: 'participantes-admision-ingreso',
        label: 'Admisión e Ingreso',
        path: PARTICIPANTES_PATHS.admisionIngreso,
      },
      {
        id: 'participantes-trayectoria-academica',
        label: 'Trayectoria Académica',
        path: PARTICIPANTES_PATHS.trayectoriaAcademica,
      },
      {
        id: 'participantes-movimientos-egreso',
        label: 'Movimientos y Egreso',
        path: PARTICIPANTES_PATHS.movimientosEgreso,
      },
    ],
  },
  {
    id: 'programacion',
    label: 'Programación',
    icon: CalendarRange,
    children: [
      {
        id: 'programacion-periodos-oferta',
        label: 'Períodos y Oferta',
        path: PROGRAMACION_PATHS.periodosOferta,
      },
      {
        id: 'programacion-ejecucion-actas',
        label: 'Ejecución y Actas',
        path: PROGRAMACION_PATHS.ejecucionActas,
      },
    ],
  },
  {
    id: 'investigacion',
    label: 'Investigación',
    icon: GraduationCap,
    children: [
      {
        id: 'investigacion-proyectos-lineas',
        label: 'Proyectos y Líneas',
        path: INVESTIGACION_PATHS.proyectosLineas,
      },
      {
        id: 'investigacion-entrevistas-revisiones',
        label: 'Entrevistas y Revisiones',
        path: INVESTIGACION_PATHS.entrevistasRevisiones,
      },
      {
        id: 'investigacion-defensas-veredictos',
        label: 'Defensas y Veredictos',
        path: INVESTIGACION_PATHS.defensasVeredictos,
      },
    ],
  },
  {
    id: 'personal-academico',
    label: 'Personal Académico',
    icon: Briefcase,
    children: [
      {
        id: 'personal-directorio',
        label: 'Directorio',
        path: PERSONAL_ACADEMICO_PATHS.directorio,
      },
      {
        id: 'personal-asignaciones-carga',
        label: 'Asignaciones y Carga',
        path: PERSONAL_ACADEMICO_PATHS.asignacionesCarga,
      },
      {
        id: 'personal-comites-academicos',
        label: 'Comités Académicos',
        path: PERSONAL_ACADEMICO_PATHS.comitesAcademicos,
      },
    ],
  },
  {
    id: 'tramites',
    label: 'Trámites',
    icon: FileText,
    children: [
      {
        id: 'tramites-solicitudes',
        label: 'Solicitudes',
        path: '/tramites/solicitudes',
      },
      {
        id: 'tramites-expedientes',
        label: 'Expedientes',
        path: '/tramites/expedientes',
      },
      {
        id: 'tramites-seguimiento',
        label: 'Seguimiento',
        path: '/tramites/seguimiento',
      },
    ],
  },
  {
    id: 'planificacion',
    label: 'Planificación',
    icon: ClipboardCheck,
    children: [
      {
        id: 'planificacion-calendario-maestro',
        label: 'Calendario Maestro',
        path: PLANIFICACION_PATHS.calendarioMaestro,
      },
      {
        id: 'planificacion-compromisos-acuerdos',
        label: 'Compromisos y Acuerdos',
        path: PLANIFICACION_PATHS.compromisosAcuerdos,
      },
    ],
  },
  {
    id: 'administracion',
    label: 'Administración',
    icon: SlidersHorizontal,
    children: [
      {
        id: 'administracion-programas-catalogos',
        label: 'Programas y Catálogos',
        path: ADMINISTRACION_PATHS.programasCatalogos,
      },
      {
        id: 'administracion-usuarios-permisos',
        label: 'Usuarios y Permisos',
        path: ADMINISTRACION_PATHS.usuariosPermisos,
      },
      {
        id: 'administracion-auditoria-respaldos',
        label: 'Auditoría y Respaldos',
        path: ADMINISTRACION_PATHS.auditoriaRespaldos,
      },
    ],
  },
]

export const DEFAULT_ROUTE_PATH = '/inicio'

export const PROFILE_ROUTE = {
  id: 'perfil',
  label: 'Perfil de Usuario',
  path: '/perfil',
  icon: User,
}

export const CONFIG_ROUTE = {
  id: 'configuracion',
  label: 'Configuración y Administración',
  path: '/configuracion',
  icon: Settings,
}

export const UTILITY_ROUTES = [PROFILE_ROUTE, CONFIG_ROUTE]

export const ALL_NAV_ROUTES = [
  ...NAVIGATION_ITEMS.flatMap((section) => {
    if (!section.children?.length) {
      return [
        {
          id: section.id,
          label: section.label,
          path: section.path,
          sectionId: null,
          sectionLabel: null,
          sectionIcon: section.icon,
        },
      ]
    }
    return section.children.map((child) => ({
      ...child,
      sectionId: section.id,
      sectionLabel: section.label,
      sectionIcon: section.icon,
    }))
  }),
  ...UTILITY_ROUTES.map((route) => ({
    ...route,
    sectionId: null,
    sectionLabel: null,
    sectionIcon: route.icon,
  })),
]

export function findRouteMetaByPath(pathname) {
  return ALL_NAV_ROUTES.find((route) => route.path === pathname) ?? null
}

export function findSectionIdByPath(pathname) {
  const match = NAVIGATION_ITEMS.find((section) =>
    section.children?.some((child) => pathname === child.path),
  )
  return match?.id ?? null
}
