import { useMemo, useState } from 'react'
import { DatabaseBackup, FileDown, History } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { CollapsibleSummary } from '../../../components/ui/CollapsibleSummary'
import { cn } from '../../../utils/cn'
import { getNombreCompleto } from '../../../utils/personFormatters'
import { useAuth } from '../../auth/hooks/useAuth'
import { AuditoriaDetalleModal } from '../components/auditoria/AuditoriaDetalleModal'
import { AuditoriaFiltersBar } from '../components/auditoria/AuditoriaFiltersBar'
import { AuditoriaTable } from '../components/auditoria/AuditoriaTable'
import { RespaldosPanel } from '../components/auditoria/RespaldosPanel'
import { ExportarAdministracionModal } from '../components/shared/ExportarAdministracionModal'
import { SectionTabs } from '../components/shared/SectionTabs'
import { useAuditoriaRespaldos } from '../hooks/useAuditoriaRespaldos'
import { useAuditoriaRespaldosView } from '../hooks/useAuditoriaRespaldosView'
import { useUsuariosAdmin } from '../hooks/useUsuariosAdmin'
import {
  AUDITORIA_EXPORT_COLUMNS,
  extractAuditoriaExportValue,
} from '../utils/administracionExportConfigs'

export function AuditoriaRespaldosPage() {
  const { user } = useAuth()
  const { usuarios } = useUsuariosAdmin()
  const {
    auditoria,
    respaldos,
    registerRespaldo,
    registerRestauracion,
  } = useAuditoriaRespaldos()

  const userPhotoMap = useMemo(() => {
    const map = new Map()
    for (const u of usuarios) {
      map.set(u.usuario, {
        nombre: getNombreCompleto(u),
        fotoUrl: u.fotoUrl ?? '',
      })
    }
    return map
  }, [usuarios])

  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    moduloFilter,
    setModuloFilter,
    accionFilter,
    setAccionFilter,
    resultadoFilter,
    setResultadoFilter,
    filteredAuditoria,
    summary,
    hasActiveFilters,
    resetFilters,
  } = useAuditoriaRespaldosView(auditoria, respaldos)

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [viewingEventId, setViewingEventId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const viewingEvent = viewingEventId
    ? (auditoria.find((item) => item.id === viewingEventId) ?? null)
    : null

  const tabs = [
    {
      id: 'auditoria',
      label: 'Historial de Cambios',
      icon: History,
      count: auditoria.length,
    },
    {
      id: 'respaldos',
      label: 'Respaldo y Recuperación',
      icon: DatabaseBackup,
      count: respaldos.length,
    },
  ]

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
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

          {activeTab === 'auditoria' && (
            <Button
              variant="primary"
              size="md"
              onClick={() => setActiveTab('respaldos')}
              className="shrink-0"
            >
              <DatabaseBackup size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Ir a Respaldos</span>
            </Button>
          )}
        </div>
      </div>

      <CollapsibleSummary
        panelId="admin-auditoria-resumen"
        ariaLabel="Resumen de auditoría y respaldos del sistema"
        title="Resumen de trazabilidad y resguardo"
        collapsedText={`Eventos: ${summary.totalEventos} · Hoy: ${summary.accionesHoy} · Respaldos: ${summary.totalRespaldos} · Último: ${summary.ultimoRespaldo}`}
        isOpen={isSummaryOpen}
        onToggle={() => setIsSummaryOpen((prev) => !prev)}
      >
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Eventos Registrados
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
            {summary.totalEventos}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">Acciones de Hoy</p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-info tabular-nums">
            {summary.accionesHoy}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">
            Alertas / Denegados
          </p>
          <p
            className={cn(
              'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
              summary.denegados > 0 ? 'text-warning' : 'text-ink',
            )}
          >
            {summary.denegados}
          </p>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-ink-muted">Último Respaldo</p>
          <p className="mt-0.5 font-mono text-base font-bold tracking-tight text-success tabular-nums">
            {summary.ultimoRespaldo}
          </p>
        </div>
      </CollapsibleSummary>

      <SectionTabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        ariaLabel="Secciones de auditoría y respaldos"
      />

      {activeTab === 'auditoria' && (
        <>
          <AuditoriaFiltersBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            moduloFilter={moduloFilter}
            onModuloChange={setModuloFilter}
            accionFilter={accionFilter}
            onAccionChange={setAccionFilter}
            resultadoFilter={resultadoFilter}
            onResultadoChange={setResultadoFilter}
            filteredCount={filteredAuditoria.length}
            totalCount={auditoria.length}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
          />

          <AuditoriaTable
            items={filteredAuditoria}
            userPhotoMap={userPhotoMap}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
            onView={setViewingEventId}
          />
        </>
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
        userMeta={viewingEvent ? userPhotoMap.get(viewingEvent.usuario) : null}
        onClose={() => setViewingEventId(null)}
      />

      <ExportarAdministracionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        title="Exportar Bitácora de Auditoría"
        description={`${filteredAuditoria.length} eventos seleccionados según filtros actuales.`}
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
