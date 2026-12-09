import { RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { Input } from '../../../../components/ui/Input'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  MODULOS_AUDITORIA,
  TIPOS_ACCION_AUDITORIA,
} from '../../constants/administracionConstants'

export function AuditoriaFiltersBar({
  searchQuery,
  onSearchChange,
  moduloFilter,
  onModuloChange,
  accionFilter,
  onAccionChange,
  fechaFilter,
  onFechaChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <Card className="p-3.5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <SearchInput
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Buscar por usuario, módulo, entidad o detalle..."
            aria-label="Buscar en el registro de auditoría"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={moduloFilter}
            onChange={(e) => onModuloChange(e.target.value)}
            aria-label="Filtrar por módulo"
            className="w-full sm:w-44"
          >
            <option value="TODOS">Todos los módulos</option>
            {MODULOS_AUDITORIA.map((mod) => (
              <option key={mod} value={mod}>
                {mod}
              </option>
            ))}
          </Select>

          <Select
            value={accionFilter}
            onChange={(e) => onAccionChange(e.target.value)}
            aria-label="Filtrar por tipo de acción"
            className="w-full sm:w-40"
          >
            <option value="TODAS">Todas las acciones</option>
            {TIPOS_ACCION_AUDITORIA.map((accion) => (
              <option key={accion} value={accion}>
                {accion}
              </option>
            ))}
          </Select>

          <Input
            type="date"
            value={fechaFilter}
            onChange={(e) => onFechaChange(e.target.value)}
            aria-label="Filtrar por fecha"
            className="w-full font-mono text-xs tabular-nums sm:w-40"
          />

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onResetFilters}
              className="shrink-0"
            >
              <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Limpiar</span>
            </Button>
          )}

          <span className="ml-auto text-xs font-medium text-ink-muted tabular-nums lg:ml-1">
            {filteredCount} de {totalCount} eventos
          </span>
        </div>
      </div>
    </Card>
  )
}
