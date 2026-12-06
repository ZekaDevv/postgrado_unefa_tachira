import { Button } from '../../../../components/ui/Button'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import { NOMBRES_PROGRAMAS_INVESTIGACION } from '../../constants/investigacionConstants'

export function DefensasFiltros({
  searchQuery,
  onSearchChange,
  programaFilter,
  onProgramaChange,
  hasActiveFilters,
  onResetFilters,
  onOpenExport,
  totalVisible,
}) {
  return (
    <section
      aria-label="Filtros de defensas y veredictos"
      className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 lg:flex-row lg:items-center"
    >
      <div className="flex-1">
        <SearchInput
          id="inv-def-search"
          aria-label="Buscar por cédula, participante o título"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onClear={() => onSearchChange('')}
          placeholder="Buscar por cédula, participante o título..."
        />
      </div>

      <div className="w-full lg:w-80">
        <Select
          id="inv-def-programa"
          aria-label="Filtrar por programa académico"
          value={programaFilter}
          onChange={(e) => onProgramaChange(e.target.value)}
        >
          <option value="">Todos los programas académicos</option>
          {NOMBRES_PROGRAMAS_INVESTIGACION.map((prog) => (
            <option key={prog} value={prog}>
              {prog}
            </option>
          ))}
        </Select>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={onResetFilters}
          >
            Limpiar filtros
          </Button>
        )}
        <Button
          type="button"
          variant="secondary"
          size="md"
          disabled={totalVisible === 0}
          onClick={onOpenExport}
        >
          Exportar Listado
        </Button>
      </div>
    </section>
  )
}
