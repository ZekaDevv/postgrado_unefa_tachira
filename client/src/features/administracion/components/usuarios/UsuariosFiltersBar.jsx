import { RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import { ROLES_SISTEMA } from '../../constants/administracionConstants'

export function UsuariosFiltersBar({
  searchQuery,
  onSearchChange,
  rolFilter,
  onRolChange,
  estadoFilter,
  onEstadoChange,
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
            placeholder="Buscar por nombre, cédula, usuario, cargo o correo..."
            aria-label="Buscar usuarios autorizados"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={rolFilter}
            onChange={(e) => onRolChange(e.target.value)}
            aria-label="Filtrar por rol de acceso"
            className="w-full sm:w-52"
          >
            <option value="TODOS">Todos los roles</option>
            {ROLES_SISTEMA.map((rol) => (
              <option key={rol.id} value={rol.id}>
                {rol.label}
              </option>
            ))}
          </Select>

          <Select
            value={estadoFilter}
            onChange={(e) => onEstadoChange(e.target.value)}
            aria-label="Filtrar por estado de cuenta"
            className="w-full sm:w-36"
          >
            <option value="TODOS">Todos</option>
            <option value="ACTIVOS">Activos</option>
            <option value="INACTIVOS">Inactivos</option>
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
            {filteredCount} de {totalCount} cuentas
          </span>
        </div>
      </div>
    </Card>
  )
}
