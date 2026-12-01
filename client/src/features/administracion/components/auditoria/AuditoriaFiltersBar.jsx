import { RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  MODULOS_AUDITORIA,
  RESULTADOS_AUDITORIA,
  TIPOS_ACCION_AUDITORIA,
} from '../../constants/administracionConstants'

export function AuditoriaFiltersBar({
  searchQuery,
  onSearchChange,
  moduloFilter,
  onModuloChange,
  accionFilter,
  onAccionChange,
  resultadoFilter,
  onResultadoChange,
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
            placeholder="Buscar por usuario, entidad, referencia o detalle del cambio..."
            aria-label="Buscar en el historial de auditoría"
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

          <Select
            value={resultadoFilter}
            onChange={(e) => onResultadoChange(e.target.value)}
            aria-label="Filtrar por resultado"
            className="w-full sm:w-36"
          >
            <option value="TODOS">Todos los resultados</option>
            {RESULTADOS_AUDITORIA.map((res) => (
              <option key={res} value={res}>
                {res}
              </option>
            ))}
          </Select>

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
