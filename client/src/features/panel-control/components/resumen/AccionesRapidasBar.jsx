import {
  CalendarCheck,
  FileDown,
  FolderPlus,
  Scale,
  UserPlus,
} from 'lucide-react'
import { useNavigate } from 'react-router'
import { Button } from '../../../../components/ui/Button'
import {
  INVESTIGACION_PATHS,
  PARTICIPANTES_PATHS,
} from '../../../layout/constants/navigation'

export function AccionesRapidasBar({ onExportClick }) {
  const navigate = useNavigate()

  const acciones = [
    {
      id: 'nuevo-participante',
      label: 'Nuevo Participante',
      icon: UserPlus,
      variant: 'primary',
      onClick: () => navigate(PARTICIPANTES_PATHS.admisionIngreso),
    },
    {
      id: 'registrar-proyecto',
      label: 'Registrar Proyecto',
      icon: FolderPlus,
      variant: 'secondary',
      onClick: () => navigate(INVESTIGACION_PATHS.proyectosLineas),
    },
    {
      id: 'gestionar-jurados',
      label: 'Gestionar Jurados',
      icon: Scale,
      variant: 'secondary',
      onClick: () => navigate(INVESTIGACION_PATHS.entrevistasRevisiones),
    },
    {
      id: 'programar-defensa',
      label: 'Programar Defensa',
      icon: CalendarCheck,
      variant: 'secondary',
      onClick: () => navigate(INVESTIGACION_PATHS.defensasVeredictos),
    },
  ]

  return (
    <section
      aria-label="Acciones rápidas de coordinación"
      className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface px-4 py-3 shadow-xs sm:px-5"
    >
      <div className="flex flex-wrap items-center gap-2">
        {acciones.map((accion) => {
          const Icon = accion.icon
          return (
            <Button
              key={accion.id}
              variant={accion.variant}
              size="sm"
              onClick={accion.onClick}
            >
              <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{accion.label}</span>
            </Button>
          )
        })}
      </div>

      <Button variant="secondary" size="sm" onClick={onExportClick}>
        <FileDown size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>Exportar Resumen</span>
      </Button>
    </section>
  )
}
