import { RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import { ROLES_ACADEMICOS } from '../../constants/personalAcademicoConstants'

export function AsignacionesFiltersBar({
  searchQuery,
  onSearchChange,
  rolFilter,
  onRolChange,
  disponibilidadFilter,
  onDisponibilidadChange,
  filteredCount,
  totalCount,
  hasFilters,
  onClearAll,
}) {
  return (
    <section
      aria-label="Filtros de carga y estado"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-6">
          <label
            htmlFor="carga-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar por cédula o nombre
          </label>
          <SearchInput
            id="carga-search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Ej. V-09.834.120 o Méndez Julio"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="carga-rol"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Rol Académico
          </label>
          <Select
            id="carga-rol"
            value={rolFilter}
            onChange={(event) => onRolChange(event.target.value)}
          >
            <option value="">Todos los roles</option>
            {ROLES_ACADEMICOS.map((rol) => (
              <option key={rol} value={rol}>
                {rol}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="carga-disponibilidad"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Estado
          </label>
          <Select
            id="carga-disponibilidad"
            value={disponibilidadFilter}
            onChange={(event) => onDisponibilidadChange(event.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="disponible">Solo activos</option>
            <option value="no-disponible">Inactivos</option>
          </Select>
        </div>
      </div>

      {hasFilters && (
        <div className="mt-2.5 flex items-center justify-between border-t border-edge/70 pt-2 text-xs text-ink-muted">
          <span className="tabular-nums">
            Mostrando <strong className="text-ink">{filteredCount}</strong> de{' '}
            <strong className="text-ink">{totalCount}</strong> registros
          </span>
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>Limpiar filtros</span>
          </button>
        </div>
      )}
    </section>
  )
}
