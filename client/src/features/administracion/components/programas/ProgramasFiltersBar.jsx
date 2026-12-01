import { RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  ESTADOS_PROGRAMA,
  NIVELES_PROGRAMA,
} from '../../constants/administracionConstants'

export function ProgramasFiltersBar({
  searchQuery,
  onSearchChange,
  nivelFilter,
  onNivelChange,
  estadoFilter,
  onEstadoChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
  showCatalogSelects = true,
}) {
  return (
    <Card className="p-3.5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <SearchInput
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder={
              showCatalogSelects
                ? 'Buscar por código, nombre del programa, coordinador o plan...'
                : 'Buscar por código, período, cohorte o estado...'
            }
            aria-label="Buscar en el catálogo institucional"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {showCatalogSelects && (
            <>
              <Select
                value={nivelFilter}
                onChange={(e) => onNivelChange(e.target.value)}
                aria-label="Filtrar por nivel académico"
                className="w-full sm:w-44"
              >
                <option value="TODOS">Todos los niveles</option>
                {NIVELES_PROGRAMA.map((nivel) => (
                  <option key={nivel} value={nivel}>
                    {nivel}
                  </option>
                ))}
              </Select>

              <Select
                value={estadoFilter}
                onChange={(e) => onEstadoChange(e.target.value)}
                aria-label="Filtrar por estado"
                className="w-full sm:w-36"
              >
                <option value="TODOS">Todos los estados</option>
                {ESTADOS_PROGRAMA.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </Select>
            </>
          )}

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
            {filteredCount} de {totalCount} registros
          </span>
        </div>
      </div>
    </Card>
  )
}
