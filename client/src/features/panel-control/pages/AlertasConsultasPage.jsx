import { AlertasNormativasList } from '../components/alertas/AlertasNormativasList'
import { ConsultaTransversal360 } from '../components/alertas/ConsultaTransversal360'
import { useAlertasConsultasView } from '../hooks/useAlertasConsultasView'

export function AlertasConsultasPage() {
  const {
    categoriaFilter,
    setCategoriaFilter,
    conteoPorCategoria,
    alertasFiltradas,
    searchQuery,
    handleSearchChange,
    handleClearSearch,
    resultadosBusqueda,
    selectedFicha,
    setSelectedKey,
    handleConsultarCedula,
  } = useAlertasConsultasView()

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6">
      <header className="border-b border-edge pb-4">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Alertas y Consultas
        </h1>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="panel-enter lg:col-span-7">
          <AlertasNormativasList
            categoriaFilter={categoriaFilter}
            onCategoriaChange={setCategoriaFilter}
            conteoPorCategoria={conteoPorCategoria}
            alertas={alertasFiltradas}
            onConsultarCedula={handleConsultarCedula}
          />
        </div>

        <div className="panel-enter panel-delay-1 lg:col-span-5">
          <ConsultaTransversal360
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onClearSearch={handleClearSearch}
            resultados={resultadosBusqueda}
            selectedFicha={selectedFicha}
            onSelectFicha={setSelectedKey}
          />
        </div>
      </div>
    </div>
  )
}
