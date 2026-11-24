import {
  Briefcase,
  CalendarRange,
  ClipboardCheck,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Users,
} from 'lucide-react'

export const NAVIGATION_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    children: [
      {
        id: 'dashboard-resumen',
        label: 'Resumen',
        path: '/dashboard/resumen',
      },
      {
        id: 'dashboard-consultas',
        label: 'Consultas',
        path: '/dashboard/consultas',
      },
    ],
  },
  {
    id: 'participantes',
    label: 'Participantes',
    icon: Users,
    children: [
      {
        id: 'participantes-registro-admision',
        label: 'Registro y Admisión',
        path: '/participantes/registro-admision',
      },
      {
        id: 'participantes-gestion-academica',
        label: 'Gestión Académica',
        path: '/participantes/gestion-academica',
      },
      {
        id: 'participantes-tramites-generales',
        label: 'Trámites Generales',
        path: '/participantes/tramites-generales',
      },
    ],
  },
  {
    id: 'programacion-academica',
    label: 'Programación Académica',
    icon: CalendarRange,
    children: [
      {
        id: 'programacion-planificacion-periodos',
        label: 'Planificación de Periodos',
        path: '/programacion-academica/planificacion-periodos',
      },
      {
        id: 'programacion-control-ejecucion',
        label: 'Control de Ejecución',
        path: '/programacion-academica/control-ejecucion',
      },
    ],
  },
  {
    id: 'investigacion',
    label: 'Investigación y Trabajos de Grado',
    icon: GraduationCap,
    children: [
      {
        id: 'investigacion-gestion-proyecto',
        label: 'Gestión de Proyecto',
        path: '/investigacion/gestion-proyecto',
      },
      {
        id: 'investigacion-revisiones-entregas',
        label: 'Revisiones y Entregas',
        path: '/investigacion/revisiones-entregas',
      },
      {
        id: 'investigacion-fase-evaluacion',
        label: 'Fase de Evaluación',
        path: '/investigacion/fase-evaluacion',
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
        path: '/personal-academico/directorio',
      },
      {
        id: 'personal-asignaciones-carga',
        label: 'Asignaciones y Carga',
        path: '/personal-academico/asignaciones-carga',
      },
    ],
  },
  {
    id: 'tramites-administrativos',
    label: 'Trámites Administrativos',
    icon: FileText,
    children: [
      {
        id: 'tramites-gestion-expedientes',
        label: 'Gestión y Expedientes',
        path: '/tramites-administrativos/gestion-expedientes',
      },
      {
        id: 'tramites-catalogo-solicitudes',
        label: 'Catálogo y Solicitudes',
        path: '/tramites-administrativos/catalogo-solicitudes',
      },
      {
        id: 'tramites-seguimiento',
        label: 'Seguimiento',
        path: '/tramites-administrativos/seguimiento',
      },
    ],
  },
  {
    id: 'planificacion-compromisos',
    label: 'Planificación y Compromisos',
    icon: ClipboardCheck,
    children: [
      {
        id: 'planificacion-agenda-institucional',
        label: 'Agenda Institucional',
        path: '/planificacion-compromisos/agenda-institucional',
      },
      {
        id: 'planificacion-control-ejecucion',
        label: 'Control de Ejecución',
        path: '/planificacion-compromisos/control-ejecucion',
      },
    ],
  },
  {
    id: 'configuracion-administracion',
    label: 'Configuración y Administración',
    icon: Settings,
    children: [
      {
        id: 'configuracion-seguridad-accesos',
        label: 'Seguridad y Accesos',
        path: '/configuracion/seguridad-accesos',
      },
      {
        id: 'configuracion-catalogos-sistema',
        label: 'Catálogos del Sistema',
        path: '/configuracion/catalogos-sistema',
      },
      {
        id: 'configuracion-historiales-acciones',
        label: 'Historiales de acciones',
        path: '/configuracion/historiales-acciones',
      },
    ],
  },
]

export const ALL_NAV_ROUTES = NAVIGATION_ITEMS.flatMap((section) =>
  section.children.map((child) => ({
    ...child,
    sectionId: section.id,
    sectionLabel: section.label,
    sectionIcon: section.icon,
  })),
)
