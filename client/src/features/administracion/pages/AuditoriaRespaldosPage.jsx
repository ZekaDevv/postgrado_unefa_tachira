import { useState } from 'react'
import { FileDown } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { useAuth } from '../../auth/hooks/useAuth'
import { AuditoriaDetalleModal } from '../components/auditoria/AuditoriaDetalleModal'
import { AuditoriaFiltersBar } from '../components/auditoria/AuditoriaFiltersBar'
import { AuditoriaTable } from '../components/auditoria/AuditoriaTable'
import { RespaldosPanel } from '../components/auditoria/RespaldosPanel'
import { ExportarAdministracionModal } from '../components/shared/ExportarAdministracionModal'
import { SectionTabs } from '../components/shared/SectionTabs'
import { useAuditoriaRespaldos } from '../hooks/useAuditoriaRespaldos'
import { useAuditoriaRespaldosView } from '../hooks/useAuditoriaRespaldosView'
import {
  AUDITORIA_EXPORT_COLUMNS,
  extractAuditoriaExportValue,
} from '../utils/administracionExportConfigs'

export function AuditoriaRespaldosPage() {
  const { user } = useAuth()
  const {
    auditoria,
    respaldos,
    registerRespaldo,
    registerRestauracion,
  } = useAuditoriaRespaldos()

  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    moduloFilter,
    setModuloFilter,
    accionFilter,
    setAccionFilter,
    fechaFilter,
    setFechaFilter,
    filteredAuditoria,
    hasActiveFilters,
    resetFilters,
  } = useAuditoriaRespaldosView(auditoria)

  const [viewingEventId, setViewingEventId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const viewingEvent = viewingEventId
    ? (auditoria.find((item) => item.id === viewingEventId) ?? null)
    : null

  const tabs = [
    {
      id: 'auditoria',
      label: 'Registro de Auditoría',
      count: auditoria.length,
    },
    {
      id: 'respaldos',
      label: 'Respaldos del Sistema',
      count: respaldos.length,
    },
  ]

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Auditoría y Respaldos
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          {activeTab === 'auditoria' && (
            <Button
              variant="secondary"
              size="md"
              onClick={() => setIsExportOpen(true)}
              disabled={filteredAuditoria.length === 0}
              className="shrink-0"
            >
              <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Exportar Bitácora</span>
            </Button>
          )}
        </div>
      </div>

      <SectionTabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        ariaLabel="Secciones de auditoría y respaldos"
      />

      {activeTab === 'auditoria' && (
        <div className="space-y-4">
          <AuditoriaFiltersBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            moduloFilter={moduloFilter}
            onModuloChange={setModuloFilter}
            accionFilter={accionFilter}
            onAccionChange={setAccionFilter}
            fechaFilter={fechaFilter}
            onFechaChange={setFechaFilter}
            filteredCount={filteredAuditoria.length}
            totalCount={auditoria.length}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
          />

          <AuditoriaTable
            items={filteredAuditoria}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
            onView={setViewingEventId}
          />
        </div>
      )}

      {activeTab === 'respaldos' && (
        <RespaldosPanel
          respaldos={respaldos}
          usuarioActual={user?.usuario ?? 'sistema'}
          onRegisterRespaldo={registerRespaldo}
          onRegisterRestauracion={registerRestauracion}
        />
      )}

      <AuditoriaDetalleModal
        evento={viewingEvent}
        onClose={() => setViewingEventId(null)}
      />

      <ExportarAdministracionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        title="Exportar Bitácora de Auditoría"
        columnsConfig={AUDITORIA_EXPORT_COLUMNS}
        registros={filteredAuditoria}
        extractValue={extractAuditoriaExportValue}
        filePrefix="auditoria-postgrado-unefa"
        sheetName="Auditoria"
        printTitle="Bitácora de Auditoría y Cambios del Sistema"
        printSubtitle="UNEFA Núcleo Táchira · Control y Trazabilidad"
      />
    </div>
  )
}
