import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  BarChart3,
  ChevronDown,
  Eye,
  FileDown,
  Pencil,
  RotateCcw,
  Search,
  X,
} from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { cn } from '../../utils/cn'
import {
  COHORTES_DISPONIBLES,
  CONDICIONES_ACADEMICAS,
  NOMBRES_PROGRAMAS,
  REGLAS_NORMATIVAS,
} from './participantesConstants'
import {
  CondicionBadge,
  IdiomaBadge,
  PermanenciaBadge,
} from './ParticipanteBadges'
import { ExportarTrayectoriaModal } from './ExportarTrayectoriaModal'
import { TrayectoriaDetalleModal } from './TrayectoriaDetalleModal'
import { TrayectoriaFormModal } from './TrayectoriaFormModal'
import {
  getAlertasParticipante,
  getApellidosYNombres,
  getPermanenciaResumen,
  getProgramaConfig,
  useParticipantes,
} from './useParticipantes'

function normalizeToken(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function stripCedula(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

function buildExtraUcCaption(trayectoria) {
  const reconocidas =
    trayectoria.unidadesCreditoReconocidas.internas +
    trayectoria.unidadesCreditoReconocidas.externas
  const acreditadas = trayectoria.unidadesCreditoAcreditadas
  const parts = []
  if (reconocidas > 0) parts.push(`${reconocidas} reconocidas`)
  if (acreditadas > 0) parts.push(`${acreditadas} acreditadas`)
  return parts.join(' · ')
}

export function TrayectoriaAcademicaPage() {
  const { participantes, updateParticipante } = useParticipantes()

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [cohorteFilter, setCohorteFilter] = useState('')
  const [condicionFilter, setCondicionFilter] = useState('')
  const [onlyAlerts, setOnlyAlerts] = useState(false)

  const [viewingId, setViewingId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const cursantes = useMemo(
    () =>
      participantes.filter((item) => item.condicionAcademica !== 'Aspirante'),
    [participantes],
  )

  const enrichedCursantes = useMemo(
    () =>
      cursantes.map((item) => {
        const programaCfg = getProgramaConfig(item.programa)
        const permanencia = getPermanenciaResumen(item)
        const alertas = getAlertasParticipante(item)
        return {
          ...item,
          _programaCfg: programaCfg,
          _permanencia: permanencia,
          _alertas: alertas,
        }
      }),
    [cursantes],
  )

  const summary = useMemo(() => {
    const total = enrichedCursantes.length
    const activos = enrichedCursantes.filter(
      (p) =>
        p.condicionAcademica === 'Activo' ||
        p.condicionAcademica === 'Solo Trabajo/Tesis',
    ).length
    const soloTesis = enrichedCursantes.filter(
      (p) => p.condicionAcademica === 'Solo Trabajo/Tesis',
    ).length
    const enRiesgo = enrichedCursantes.filter(
      (p) =>
        p.condicionAcademica === 'En Riesgo' ||
        p.condicionAcademica === 'Suspendido' ||
        (p.condicionAcademica !== 'Egresado' &&
          p.trayectoria.indiceAcademico > 0 &&
          p.trayectoria.indiceAcademico <
            REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA),
    ).length
    const conAlertas = enrichedCursantes.filter(
      (p) => p._alertas.length > 0,
    ).length

    return { total, activos, soloTesis, enRiesgo, conAlertas }
  }, [enrichedCursantes])

  const filteredCursantes = useMemo(() => {
    const query = normalizeToken(searchQuery)
    const plainCedula = stripCedula(searchQuery)

    return enrichedCursantes.filter((item) => {
      if (programaFilter && item.programa !== programaFilter) return false
      if (cohorteFilter && item.cohorte !== cohorteFilter) return false
      if (condicionFilter && item.condicionAcademica !== condicionFilter) {
        return false
      }
      if (onlyAlerts && item._alertas.length === 0) return false

      if (!query) return true

      const nombreCompleto = normalizeToken(`${item.nombres} ${item.apellidos}`)
      const apellidosNombres = normalizeToken(
        `${item.apellidos} ${item.nombres}`,
      )
      const expediente = normalizeToken(item.expediente)
      const cedula = normalizeToken(item.cedula)
      const cedulaStripped = stripCedula(item.cedula)

      return (
        nombreCompleto.includes(query) ||
        apellidosNombres.includes(query) ||
        expediente.includes(query) ||
        cedula.includes(query) ||
        (plainCedula !== '' && cedulaStripped.includes(plainCedula))
      )
    })
  }, [
    enrichedCursantes,
    searchQuery,
    programaFilter,
    cohorteFilter,
    condicionFilter,
    onlyAlerts,
  ])

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      programaFilter ||
      cohorteFilter ||
      condicionFilter ||
      onlyAlerts,
  )

  const handleResetFilters = () => {
    setSearchQuery('')
    setProgramaFilter('')
    setCohorteFilter('')
    setCondicionFilter('')
    setOnlyAlerts(false)
  }

  const viewingParticipante = viewingId
    ? (participantes.find((item) => item.id === viewingId) ?? null)
    : null

  const editingParticipante = editingId
    ? (participantes.find((item) => item.id === editingId) ?? null)
    : null

  const handleSaveTrayectoria = (id, updatedData) => {
    updateParticipante(id, updatedData)
    setEditingId(null)
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      {/* Encabezado */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Trayectoria Académica
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            Seguimiento de prosecución, unidades crédito, índice de permanencia
            (mín. 14,50), idioma instrumental y alertas académicas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={onlyAlerts ? 'accent' : 'secondary'}
            size="md"
            onClick={() => setOnlyAlerts((prev) => !prev)}
            aria-pressed={onlyAlerts}
            className="shrink-0"
          >
            <AlertTriangle size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Alertas Académicas</span>
            <span
              className={cn(
                'ml-0.5 rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
                onlyAlerts
                  ? 'bg-on-accent/15 text-on-accent'
                  : 'bg-warning-bg text-warning',
              )}
            >
              {summary.conAlertas}
            </span>
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsExportOpen(true)}
            disabled={filteredCursantes.length === 0}
            className="shrink-0"
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Reporte</span>
          </Button>
        </div>
      </div>

      {/* Resumen estadístico desplegable */}
      <section
        aria-label="Resumen estadístico de trayectoria académica"
        className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
      >
        <button
          type="button"
          onClick={() => setIsSummaryOpen((prev) => !prev)}
          aria-expanded={isSummaryOpen}
          aria-controls="trayectoria-resumen-panel"
          className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-150 hover:bg-surface-subtle/60"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
              <BarChart3
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-accent"
              />
              <span>Resumen de prosecución</span>
            </span>

            {!isSummaryOpen && (
              <span className="text-xs text-ink-muted tabular-nums">
                Cursantes: {summary.total} · Activos: {summary.activos} · En
                riesgo: {summary.enRiesgo} · Alertas: {summary.conAlertas}
              </span>
            )}
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-ink-secondary">
            <span>{isSummaryOpen ? 'Ocultar' : 'Mostrar'}</span>
            <ChevronDown
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className={cn(
                'transition-transform duration-200',
                isSummaryOpen && 'rotate-180',
              )}
            />
          </span>
        </button>

        {isSummaryOpen && (
          <div
            id="trayectoria-resumen-panel"
            className="grid grid-cols-2 divide-x divide-y divide-edge border-t border-edge sm:grid-cols-4 sm:divide-y-0"
          >
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Participantes con Trayectoria
              </p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
                {summary.total}
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Activos / Solo Tesis
              </p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
                {summary.activos}{' '}
                <span className="text-xs font-normal text-ink-muted">
                  ({summary.soloTesis} solo tesis)
                </span>
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                En Riesgo / Suspendidos
              </p>
              <p
                className={cn(
                  'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
                  summary.enRiesgo > 0 ? 'text-danger' : 'text-ink',
                )}
              >
                {summary.enRiesgo}
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Casos con Alertas Activas
              </p>
              <p
                className={cn(
                  'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
                  summary.conAlertas > 0 ? 'text-warning' : 'text-ink',
                )}
              >
                {summary.conAlertas}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Barra de filtros */}
      <section
        aria-label="Filtros de trayectoria académica"
        className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-4">
            <label
              htmlFor="tray-search"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Buscar por cédula, expediente o nombre
            </label>
            <div className="relative">
              <Search
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
              />
              <Input
                id="tray-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ej. V-15.308.771, EXP-2024 o Peña"
                className="pr-9 pl-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute inset-y-0 right-0 flex w-9 items-center justify-center rounded-r-[var(--radius-md)] text-ink-muted hover:text-ink"
                >
                  <X size={14} strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="tray-filter-programa"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Programa de Postgrado
            </label>
            <select
              id="tray-filter-programa"
              value={programaFilter}
              onChange={(e) => setProgramaFilter(e.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
            >
              <option value="">Todos los programas</option>
              {NOMBRES_PROGRAMAS.map((programa) => (
                <option key={programa} value={programa}>
                  {programa}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="tray-filter-cohorte"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Cohorte
            </label>
            <select
              id="tray-filter-cohorte"
              value={cohorteFilter}
              onChange={(e) => setCohorteFilter(e.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
            >
              <option value="">Todas</option>
              {COHORTES_DISPONIBLES.map((cohorte) => (
                <option key={cohorte} value={cohorte}>
                  {cohorte}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="tray-filter-condicion"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Condición
            </label>
            <select
              id="tray-filter-condicion"
              value={condicionFilter}
              onChange={(e) => setCondicionFilter(e.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
            >
              <option value="">Todas</option>
              {CONDICIONES_ACADEMICAS.filter((c) => c !== 'Aspirante').map(
                (cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ),
              )}
            </select>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
          <span className="tabular-nums">
            Mostrando{' '}
            <strong className="text-ink">{filteredCursantes.length}</strong> de{' '}
            <strong className="text-ink">{cursantes.length}</strong>{' '}
            participantes
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>
      </section>

      {/* Tabla principal de Trayectoria */}
      <section
        aria-label="Listado de trayectoria académica"
        className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
      >
        {filteredCursantes.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <p className="text-sm font-medium text-ink">
              No se encontraron participantes con los filtros aplicados.
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Ajusta los criterios de búsqueda o restablece los filtros activos.
            </p>
            {hasActiveFilters && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleResetFilters}
                className="mt-4"
              >
                <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Restablecer filtros</span>
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] border-collapse text-left text-sm">
              <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <tr>
                  <th className="px-4 py-3">Participante</th>
                  <th className="px-4 py-3">Programa y Cohorte</th>
                  <th className="px-4 py-3">Avance UC</th>
                  <th className="px-4 py-3 text-center">Índice</th>
                  <th className="px-4 py-3">Permanencia / Idioma</th>
                  <th className="px-4 py-3">Condición</th>
                  <th className="px-4 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-edge">
                {filteredCursantes.map((item) => {
                  const ucAprobadas = item.trayectoria.unidadesCreditoAprobadas
                  const ucMinimas = item._programaCfg.ucMinimas
                  const pct = Math.min(
                    100,
                    Math.round((ucAprobadas / ucMinimas) * 100),
                  )
                  const indice = item.trayectoria.indiceAcademico
                  const bajoMinimo =
                    item.condicionAcademica !== 'Egresado' &&
                    indice > 0 &&
                    indice < REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA
                  const extraUcCaption = buildExtraUcCaption(item.trayectoria)

                  return (
                    <tr
                      key={item.id}
                      className="transition-colors duration-150 hover:bg-surface-subtle/60"
                    >
                      {/* Participante */}
                      <td className="px-4 py-3 align-top">
                        <p className="font-medium text-ink">
                          {getApellidosYNombres(item)}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-xs text-ink-muted tabular-nums">
                          <span>{item.cedula}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.expediente}</span>
                        </div>
                      </td>

                      {/* Programa y Cohorte */}
                      <td className="px-4 py-3 align-top">
                        <p className="max-w-[260px] font-medium text-ink">
                          {item.programa}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                          Cohorte {item.cohorte}
                          {item.terminoActual
                            ? ` · Término ${item.terminoActual}`
                            : ''}
                          {item.periodoActual ? ` (${item.periodoActual})` : ''}
                        </p>
                      </td>

                      {/* Avance UC */}
                      <td className="px-4 py-3 align-top">
                        <div className="w-32">
                          <div className="flex items-baseline justify-between text-xs tabular-nums">
                            <span className="font-semibold text-ink">
                              {ucAprobadas} / {ucMinimas} UC
                            </span>
                            <span className="text-ink-muted">{pct}%</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-edge">
                            <div
                              className={cn(
                                'h-full rounded-full transition-[width] duration-200',
                                pct >= 100 ? 'bg-success' : 'bg-accent',
                              )}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          {extraUcCaption && (
                            <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
                              {extraUcCaption}
                            </p>
                          )}
                        </div>
                      </td>

                      {/* Índice */}
                      <td className="px-4 py-3 text-center align-top tabular-nums">
                        <span
                          className={cn(
                            'text-sm font-semibold',
                            bajoMinimo ? 'text-danger' : 'text-ink',
                          )}
                        >
                          {indice > 0 ? indice.toFixed(2) : '—'}
                        </span>
                        {bajoMinimo && (
                          <span className="mt-0.5 block text-[11px] font-medium text-danger">
                            &lt; 14,50
                          </span>
                        )}
                      </td>

                      {/* Permanencia e Idioma */}
                      <td className="px-4 py-3 align-top">
                        <div className="flex flex-col items-start gap-1.5">
                          <div className="flex items-center gap-1.5">
                            <PermanenciaBadge
                              estado={item._permanencia.estado}
                              fechaLimite={item._permanencia.fechaLimite}
                            />
                            {item._permanencia.fechaLimite && (
                              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                                {item._permanencia.fechaLimite}
                              </span>
                            )}
                          </div>
                          <IdiomaBadge
                            estado={item.trayectoria.idiomaInstrumental.estado}
                            nota={item.trayectoria.idiomaInstrumental.nota}
                          />
                        </div>
                      </td>

                      {/* Condición y Alertas */}
                      <td className="px-4 py-3 align-top">
                        <div className="flex flex-col items-start gap-1.5">
                          <CondicionBadge condicion={item.condicionAcademica} />
                          {item._alertas.length > 0 && (
                            <span
                              title={item._alertas
                                .map((a) => a.mensaje)
                                .join(' · ')}
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-warning tabular-nums"
                            >
                              <AlertTriangle
                                size={12}
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              <span>
                                {item._alertas.length}{' '}
                                {item._alertas.length === 1
                                  ? 'alerta'
                                  : 'alertas'}
                              </span>
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Acciones */}
                      <td className="px-4 py-3 text-right align-top">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setViewingId(item.id)}
                            aria-label={`Ver ficha de trayectoria de ${getApellidosYNombres(item)}`}
                            title="Ver ficha completa"
                          >
                            <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditingId(item.id)}
                            aria-label={`Actualizar trayectoria de ${getApellidosYNombres(item)}`}
                            title="Actualizar trayectoria"
                          >
                            <Pencil
                              size={16}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Modales */}
      <TrayectoriaDetalleModal
        participante={viewingParticipante}
        onClose={() => setViewingId(null)}
        onEdit={(person) => {
          setViewingId(null)
          setEditingId(person.id)
        }}
      />

      {editingParticipante && (
        <TrayectoriaFormModal
          key={editingParticipante.id}
          participante={editingParticipante}
          onClose={() => setEditingId(null)}
          onSave={handleSaveTrayectoria}
        />
      )}

      <ExportarTrayectoriaModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        registros={filteredCursantes}
      />
    </div>
  )
}
