import { RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  GRADOS_ACADEMICOS,
  PROCEDENCIAS,
  ROLES_ACADEMICOS,
} from '../../constants/personalAcademicoConstants'

export function DirectorioFiltersBar({
  searchQuery,
  onSearchChange,
  gradoFilter,
  onGradoChange,
  procedenciaFilter,
  onProcedenciaChange,
  rolFilter,
  onRolChange,
  filteredCount,
  totalCount,
  selectedCount,
  onClearSelection,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros de búsqueda"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-5">
          <label
            htmlFor="dir-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar por cédula o nombre
          </label>
          <SearchInput
            id="dir-search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Ej. V-14.892.103 o Méndez Julio"
          />
        </div>

        <div className="sm:col-span-1 md:col-span-2">
          <label
            htmlFor="dir-grado"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Grado Académico
          </label>
          <Select
            id="dir-grado"
            value={gradoFilter}
            onChange={(event) => onGradoChange(event.target.value)}
          >
            <option value="">Todos</option>
            {GRADOS_ACADEMICOS.map((grado) => (
              <option key={grado} value={grado}>
                {grado}
              </option>
            ))}
          </Select>
        </div>

        <div className="sm:col-span-1 md:col-span-2">
          <label
            htmlFor="dir-procedencia"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Procedencia
          </label>
          <Select
            id="dir-procedencia"
            value={procedenciaFilter}
            onChange={(event) => onProcedenciaChange(event.target.value)}
          >
            <option value="">Todas</option>
            {PROCEDENCIAS.map((proc) => (
              <option key={proc} value={proc}>
                {proc}
              </option>
            ))}
          </Select>
        </div>

        <div className="sm:col-span-1 md:col-span-3">
          <label
            htmlFor="dir-rol"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Rol Académico
          </label>
          <Select
            id="dir-rol"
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
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          <span>
            Mostrando <strong className="text-ink">{filteredCount}</strong> de{' '}
            <strong className="text-ink">{totalCount}</strong> registros
          </span>
          {selectedCount > 0 && (
            <>
              <span aria-hidden="true" className="text-edge-strong">
                |
              </span>
              <span className="font-medium text-accent">
                {selectedCount}{' '}
                {selectedCount === 1 ? 'seleccionado' : 'seleccionados'}
              </span>
              <button
                type="button"
                onClick={onClearSelection}
                className="text-xs text-ink-muted underline hover:text-ink"
              >
                Deseleccionar todos
              </button>
            </>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>Limpiar filtros</span>
          </button>
        )}
      </div>
    </section>
  )
}
