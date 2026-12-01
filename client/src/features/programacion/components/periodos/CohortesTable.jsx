import { RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { CohorteProgramaCard } from './CohorteProgramaCard'
import { CohortesFiltersBar } from './CohortesFiltersBar'

export function CohortesTable({
  programas,
  cohortesView,
  totalCount,
  onCreateCohorte,
  onEditCohorte,
  onVerOfertaCohorte,
  onOfertarSeccionParaCohorte,
}) {
  return (
    <div className="space-y-4">
      <CohortesFiltersBar
        programas={programas}
        searchQuery={cohortesView.searchQuery}
        onSearchChange={cohortesView.setSearchQuery}
        programaFilter={cohortesView.programaFilter}
        onProgramaChange={cohortesView.setProgramaFilter}
        terminoFilter={cohortesView.terminoFilter}
        onTerminoChange={cohortesView.setTerminoFilter}
        estadoFilter={cohortesView.estadoFilter}
        onEstadoChange={cohortesView.setEstadoFilter}
        coberturaFilter={cohortesView.coberturaFilter}
        onCoberturaChange={cohortesView.setCoberturaFilter}
        filteredCount={cohortesView.filteredCohortes.length}
        totalCount={totalCount}
        hasActiveFilters={cohortesView.hasActiveFilters}
        onResetFilters={cohortesView.resetFilters}
        onCreateCohorte={onCreateCohorte}
      />

      {cohortesView.cohortesPorPrograma.length === 0 ? (
        <section
          aria-label="Sin resultados de cohortes"
          className="rounded-[var(--radius-lg)] border border-edge bg-surface px-6 py-12 text-center shadow-xs"
        >
          <p className="text-sm font-medium text-ink">
            No se encontraron cohortes con los filtros aplicados.
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Ajusta los filtros o habilita una nueva cohorte en el período.
          </p>
          {cohortesView.hasActiveFilters && (
            <Button
              variant="secondary"
              size="sm"
              onClick={cohortesView.resetFilters}
              className="mt-4"
            >
              <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Limpiar filtros</span>
            </Button>
          )}
        </section>
      ) : (
        <div className="space-y-3.5">
          {cohortesView.cohortesPorPrograma.map(({ programa, cohortes }) => (
            <CohorteProgramaCard
              key={programa.id}
              programa={programa}
              cohortes={cohortes}
              onCreateCohorte={onCreateCohorte}
              onEditCohorte={onEditCohorte}
              onVerOfertaCohorte={onVerOfertaCohorte}
              onOfertarSeccionParaCohorte={onOfertarSeccionParaCohorte}
            />
          ))}
        </div>
      )}
    </div>
  )
}
