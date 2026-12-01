import { AlertaNormativaCard } from '../components/alertas/AlertaNormativaCard'
import { AlertasFilterBar } from '../components/alertas/AlertasFilterBar'
import { Consulta360Panel } from '../components/alertas/Consulta360Panel'
import { useAlertasConsultasView } from '../hooks/useAlertasConsultasView'

export function AlertasConsultasPage() {
  const {
    severidadFilter,
    setSeveridadFilter,
    conteosAlertas,
    alertasFiltradas,
    toggleAlertaAtendida,
    searchQuery,
    setSearchQuery,
    clearSearch,
    quickFilter,
    setQuickFilter,
    conteosConsulta360,
    perfilesFiltrados,
    mostrarTodosPerfiles,
    setMostrarTodosPerfiles,
    consultarPorCedula,
  } = useAlertasConsultasView()

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6">
      <header className="border-b border-edge pb-4">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Alertas y Consultas
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Centro normativo y consulta integral de participantes — Reglamento
          2022 y Normativa 2015
        </p>
      </header>

      <div className="panel-enter">
        <Consulta360Panel
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={clearSearch}
          quickFilter={quickFilter}
          onQuickFilterChange={setQuickFilter}
          conteos={conteosConsulta360}
          perfiles={perfilesFiltrados}
          mostrarTodos={mostrarTodosPerfiles}
          onToggleMostrarTodos={setMostrarTodosPerfiles}
        />
      </div>

      <section aria-labelledby="alertas-normativas-title" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="alertas-normativas-title"
            className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink"
          >
            Alertas Normativas por Severidad
          </h2>
        </div>

        <AlertasFilterBar
          severidadFilter={severidadFilter}
          onFilterChange={setSeveridadFilter}
          conteos={conteosAlertas}
        />

        {alertasFiltradas.length === 0 ? (
          <div className="rounded-[var(--radius-lg)] border border-edge bg-surface px-6 py-12 text-center text-sm text-ink-secondary">
            No hay alertas registradas en esta categoría.
          </div>
        ) : (
          <div className="panel-enter panel-delay-1 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {alertasFiltradas.map((alerta) => (
              <AlertaNormativaCard
                key={alerta.id}
                alerta={alerta}
                onToggleAtendida={toggleAlertaAtendida}
                onConsultarCedula={consultarPorCedula}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
