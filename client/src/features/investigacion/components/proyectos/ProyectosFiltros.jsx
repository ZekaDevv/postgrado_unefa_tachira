import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import { NOMBRES_PROGRAMAS_INVESTIGACION } from '../../constants/investigacionConstants'
import { ESTADOS_FASE_PROYECTOS } from '../../hooks/useProyectosLineasView'

export function ProyectosFiltros({
  searchQuery,
  onSearchChange,
  programaFilter,
  onProgramaChange,
  lineaFilter,
  onLineaChange,
  lineasDisponibles,
  estadoFilter,
  onEstadoChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros de proyectos y líneas de investigación"
      className="border border-edge bg-surface p-3.5"
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-4">
          <label
            htmlFor="inv-proy-search"
            className="mb-1 block text-[11px] font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar por cédula, participante o título
          </label>
          <SearchInput
            id="inv-proy-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Cédula, apellidos, nombres o título..."
          />
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="inv-proy-programa"
            className="mb-1 block text-[11px] font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Programa Académico
          </label>
          <Select
            id="inv-proy-programa"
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

        <div className="lg:col-span-3">
          <label
            htmlFor="inv-proy-linea"
            className="mb-1 block text-[11px] font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Línea de Investigación
          </label>
          <Select
            id="inv-proy-linea"
            value={lineaFilter}
            onChange={(e) => onLineaChange(e.target.value)}
          >
            <option value="">Todas las líneas de investigación</option>
            {lineasDisponibles.map((linea) => (
              <option key={linea} value={linea}>
                {linea}
              </option>
            ))}
          </Select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="inv-proy-estado"
            className="mb-1 block text-[11px] font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Etapa
          </label>
          <Select
            id="inv-proy-estado"
            value={estadoFilter}
            onChange={(e) => onEstadoChange(e.target.value)}
          >
            <option value="">Todas las etapas</option>
            {ESTADOS_FASE_PROYECTOS.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-edge pt-2.5 text-xs text-ink-muted">
        <span className="tabular-nums">
          Mostrando <strong className="font-semibold text-ink">{filteredCount}</strong> de{' '}
          <strong className="font-semibold text-ink">{totalCount}</strong> proyectos
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="font-medium text-ink-secondary underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </section>
  )
}
