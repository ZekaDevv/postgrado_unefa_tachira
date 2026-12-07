import {
  Award,
  BookOpen,
  CalendarRange,
  GraduationCap,
  LayoutDashboard,
  Leaf,
  Scale,
  Users,
} from 'lucide-react'
import {
  INVESTIGACION_PATHS,
  PANEL_CONTROL_PATHS,
  PARTICIPANTES_PATHS,
  PROGRAMACION_PATHS,
} from '../../layout/constants/navigation'

export const PROGRAMAS_NUCLEO_TACHIRA = [
  {
    id: 'doctorado-innovaciones-educativas',
    nivel: 'Doctorado',
    nombre: 'Doctorado en Innovaciones Educativas',
    icon: BookOpen,
  },
  {
    id: 'doctorado-ciencias-gerenciales',
    nivel: 'Doctorado',
    nombre: 'Doctorado en Ciencias Gerenciales',
    icon: Award,
  },
  {
    id: 'maestria-ciencias-juridicas',
    nivel: 'Maestría',
    nombre: 'Maestría en Ciencias Jurídicas',
    icon: Scale,
  },
  {
    id: 'maestria-gerencia-ambiental',
    nivel: 'Maestría',
    nombre: 'Maestría en Gerencia Ambiental',
    icon: Leaf,
  },
  {
    id: 'maestria-gerencia-recursos-humanos',
    nivel: 'Maestría',
    nombre: 'Maestría en Gerencia de Recursos Humanos',
    icon: Users,
  },
]

export const AREAS_GESTION_ACADEMICA = [
  {
    id: 'area-panel-control',
    titulo: 'Panel de Control',
    descripcion: 'Indicadores ejecutivos y alertas por programa.',
    path: PANEL_CONTROL_PATHS.resumenEjecutivo,
    icon: LayoutDashboard,
  },
  {
    id: 'area-participantes',
    titulo: 'Participantes',
    descripcion: 'Admisión, trayectoria académica y seguimiento de egreso.',
    path: PARTICIPANTES_PATHS.admisionIngreso,
    icon: Users,
  },
  {
    id: 'area-programacion',
    titulo: 'Programación Académica',
    descripcion: 'Períodos, oferta de secciones y gestión de cohortes.',
    path: PROGRAMACION_PATHS.periodosOferta,
    icon: CalendarRange,
  },
  {
    id: 'area-investigacion-personal',
    titulo: 'Investigación y Personal',
    descripcion: 'Proyectos, jurados, defensas y cuerpo docente.',
    path: INVESTIGACION_PATHS.proyectosLineas,
    icon: GraduationCap,
  },
]
