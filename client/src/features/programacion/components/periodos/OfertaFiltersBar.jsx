import { AlertTriangle, LayoutGrid, RotateCcw, Table2 } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import { cn } from '../../../../utils/cn'
import {
  ESTADOS_SECCION,
  TERMINOS_CATALOGO,
} from '../../constants/programacionConstants'

function FilterSelectField({ id, label, value, onChange, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
      >
        {label}
      </label>
      <Select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </Select>
    </div>
  )
}

export function OfertaFiltersBar({
  programas,
  cohortesPeriodo,
  aulasOptions,
  filters,
  setters,
  alertasCount,
  ofertaViewMode,
  onChangeViewMode,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros de oferta académica"
      className="space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-3">
          <label
            htmlFor="ofe-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar asignatura, docente o aula
          </label>
          <SearchInput
            id="ofe-search"
            value={filters.searchQuery}
            onChange={(e) => setters.setSearchQuery(e.target.value)}
            onClear={() => setters.setSearchQuery('')}
            placeholder="Ej. DIE-101, Zambrano o Aula 3"
          />
        </div>

        <div className="md:col-span-3">
          <FilterSelectField
            id="ofe-filter-programa"
            label="Programa"
            value={filters.programaFilter}
            onChange={setters.handleProgramaFilterChange}
          >
            <option value="">Todos los programas</option>
            {programas.map((prog) => (
              <option key={prog.id} value={prog.id}>
                {prog.id} — {prog.nombre}
              </option>
            ))}
          </FilterSelectField>
        </div>

        <div className="md:col-span-2">
          <FilterSelectField
            id="ofe-filter-cohorte"
            label="Cohorte del período"
            value={filters.cohorteFilter}
            onChange={setters.setCohorteFilter}
          >
            <option value="">Todas ({cohortesPeriodo.length})</option>
            {cohortesPeriodo.map((coh) => (
              <option key={coh.id} value={coh.id}>
                {coh.programaId} · {coh.codigoCohorte} (T{coh.termino})
              </option>
            ))}
          </FilterSelectField>
        </div>

        <div className="md:col-span-1">
          <FilterSelectField
            id="ofe-filter-termino"
            label="Término"
            value={filters.terminoFilter}
            onChange={setters.setTerminoFilter}
          >
            <option value="">Todos</option>
            {TERMINOS_CATALOGO.map((t) => (
              <option key={t} value={String(t)}>
                Término {t}
              </option>
            ))}
          </FilterSelectField>
        </div>

        <div className="md:col-span-2">
          <FilterSelectField
            id="ofe-filter-aula"
            label="Aula (Sábados)"
            value={filters.aulaFilter}
            onChange={setters.setAulaFilter}
          >
            <option value="">Todas las aulas</option>
            {aulasOptions.map((num) => (
              <option key={num} value={String(num)}>
                Aula {num}
              </option>
            ))}
            <option value="sin_aula">Sin aula asignada</option>
          </FilterSelectField>
        </div>

        <div className="md:col-span-1">
          <FilterSelectField
            id="ofe-filter-estado"
            label="Estado"
            value={filters.estadoFilter}
            onChange={setters.setEstadoFilter}
          >
            <option value="">Todos</option>
            {ESTADOS_SECCION.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </FilterSelectField>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2.5 text-xs text-ink-muted">
        <span className="tabular-nums">
          Mostrando <strong className="text-ink">{filteredCount}</strong> de{' '}
          <strong className="text-ink">{totalCount}</strong> secciones
        </span>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label="Modo de visualización de oferta"
            className="inline-flex rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode('tabla')}
              aria-pressed={ofertaViewMode === 'tabla'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-medium transition-colors',
                ofertaViewMode === 'tabla'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-secondary hover:text-ink',
              )}
            >
              <Table2 size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Tabla General</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('agrupada')}
              aria-pressed={ofertaViewMode === 'agrupada'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-medium transition-colors',
                ofertaViewMode === 'agrupada'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-secondary hover:text-ink',
              )}
            >
              <LayoutGrid size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Por Programa y Cohorte</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setters.setOnlyAlertas((prev) => !prev)}
            aria-pressed={filters.onlyAlertas}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium transition-colors',
              filters.onlyAlertas
                ? 'border-warning-border bg-warning-bg text-warning'
                : 'border-edge bg-surface-subtle/60 text-ink-secondary hover:bg-surface-subtle hover:text-ink',
            )}
          >
            <AlertTriangle size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Alertas de Oferta</span>
            <span className="font-mono font-semibold tabular-nums">
              ({alertasCount})
            </span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
