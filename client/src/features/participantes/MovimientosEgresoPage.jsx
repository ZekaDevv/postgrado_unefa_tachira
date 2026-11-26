import { useMemo, useState } from 'react'
import {
  ArrowLeftRight,
  Award,
  BarChart3,
  ChevronDown,
  ClipboardCheck,
  Eye,
  FileDown,
  FilePlus2,
  RotateCcw,
  Search,
  X,
} from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { cn } from '../../utils/cn'
import {
  ESTADOS_SOLICITUD,
  MODALIDADES_GRADO,
  NOMBRES_PROGRAMAS,
  TIPOS_MOVIMIENTO,
} from './participantesConstants'
import {
  CondicionBadge,
  EstadoSolicitudBadge,
  TipoMovimientoBadge,
} from './ParticipanteBadges'
import { EgresoDetalleModal } from './EgresoDetalleModal'
import { ExportarMovimientosEgresoModal } from './ExportarMovimientosEgresoModal'
import { MovimientoDetalleModal } from './MovimientoDetalleModal'
import { MovimientoFormModal } from './MovimientoFormModal'
import {
  getApellidosYNombres,
  getProgramaConfig,
  getRequisitosGradoResumen,
  useParticipantes,
} from './useParticipantes'

const ESTADO_MOV_ORDER = {
  Pendiente: 1,
  Aprobado: 2,
  Rechazado: 3,
}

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

export function MovimientosEgresoPage() {
  const {
    participantes,
    registrarMovimiento,
    resolverMovimiento,
    toggleRequisitoGrado,
    actualizarEgreso,
  } = useParticipantes()

  const [activeTab, setActiveTab] = useState('movimientos')
  const [isSummaryOpen, setIsSummaryOpen] = useState(true)

  // Filtros de Movimientos
  const [movSearch, setMovSearch] = useState('')
  const [movTipoFilter, setMovTipoFilter] = useState('')
  const [movEstadoFilter, setMovEstadoFilter] = useState('')
  const [movProgramaFilter, setMovProgramaFilter] = useState('')

  // Filtros de Egreso
  const [egrSearch, setEgrSearch] = useState('')
  const [egrProgramaFilter, setEgrProgramaFilter] = useState('')
  const [egrModalidadFilter, setEgrModalidadFilter] = useState('')
  const [mostrarTodosCursantes, setMostrarTodosCursantes] = useState(false)

  // Modales
  const [isMovFormOpen, setIsMovFormOpen] = useState(false)
  const [viewingMovRef, setViewingMovRef] = useState(null)
  const [viewingEgresoId, setViewingEgresoId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  // Lista plana de todos los movimientos
  const allMovimientos = useMemo(() => {
    const items = []
    for (const p of participantes) {
      for (const mov of p.movimientos) {
        items.push({ participante: p, movimiento: mov })
      }
    }
    return items.sort((a, b) => {
      const rankA = ESTADO_MOV_ORDER[a.movimiento.estado] ?? 9
      const rankB = ESTADO_MOV_ORDER[b.movimiento.estado] ?? 9
      if (rankA !== rankB) return rankA - rankB
      return String(b.movimiento.fechaSolicitud).localeCompare(
        String(a.movimiento.fechaSolicitud),
      )
    })
  }, [participantes])

  // Lista de candidatos a grado / egresados
  const egresoBaseList = useMemo(() => {
    return participantes
      .filter((p) => {
        if (p.condicionAcademica === 'Aspirante') return false
        if (mostrarTodosCursantes) return true
        return (
          p.condicionAcademica === 'Egresado' ||
          p.egreso.elegibleGrado ||
          p.condicionAcademica === 'Solo Trabajo/Tesis'
        )
      })
      .map((p) => ({
        ...p,
        _programaCfg: getProgramaConfig(p.programa),
        _reqGrado: getRequisitosGradoResumen(p),
      }))
      .sort((a, b) => {
        if (
          a.condicionAcademica === 'Egresado' &&
          b.condicionAcademica !== 'Egresado'
        ) {
          return 1
        }
        if (
          b.condicionAcademica === 'Egresado' &&
          a.condicionAcademica !== 'Egresado'
        ) {
          return -1
        }
        return b._reqGrado.completed - a._reqGrado.completed
      })
  }, [participantes, mostrarTodosCursantes])

  // KPIs globales
  const summary = useMemo(() => {
    const pendientes = allMovimientos.filter(
      (item) => item.movimiento.estado === 'Pendiente',
    ).length
    const resueltos = allMovimientos.length - pendientes
    const candidatos = participantes.filter(
      (p) =>
        p.condicionAcademica !== 'Egresado' &&
        (p.egreso.elegibleGrado ||
          p.condicionAcademica === 'Solo Trabajo/Tesis'),
    ).length
    const egresados = participantes.filter(
      (p) => p.condicionAcademica === 'Egresado',
    ).length

    return { pendientes, resueltos, candidatos, egresados }
  }, [allMovimientos, participantes])

  // Filtrado Movimientos
  const filteredMovimientos = useMemo(() => {
    const query = normalizeToken(movSearch)
    const plainCedula = stripCedula(movSearch)

    return allMovimientos.filter(({ participante, movimiento }) => {
      if (movTipoFilter && movimiento.tipo !== movTipoFilter) return false
      if (movEstadoFilter && movimiento.estado !== movEstadoFilter) return false
      if (movProgramaFilter && participante.programa !== movProgramaFilter) {
        return false
      }
      if (!query) return true

      const nombre = normalizeToken(
        `${participante.nombres} ${participante.apellidos}`,
      )
      const apellidosNombre = normalizeToken(
        `${participante.apellidos} ${participante.nombres}`,
      )
      const cedula = normalizeToken(participante.cedula)
      const cedulaPlain = stripCedula(participante.cedula)
      const movId = normalizeToken(movimiento.id)
      const motivo = normalizeToken(movimiento.motivo)

      return (
        nombre.includes(query) ||
        apellidosNombre.includes(query) ||
        cedula.includes(query) ||
        (plainCedula !== '' && cedulaPlain.includes(plainCedula)) ||
        movId.includes(query) ||
        motivo.includes(query)
      )
    })
  }, [
    allMovimientos,
    movSearch,
    movTipoFilter,
    movEstadoFilter,
    movProgramaFilter,
  ])

  // Filtrado Egreso
  const filteredEgreso = useMemo(() => {
    const query = normalizeToken(egrSearch)
    const plainCedula = stripCedula(egrSearch)

    return egresoBaseList.filter((item) => {
      if (egrProgramaFilter && item.programa !== egrProgramaFilter) return false
      if (egrModalidadFilter) {
        if (egrModalidadFilter === 'SIN_DEFINIR') {
          if (item.egreso.modalidadGrado) return false
        } else if (item.egreso.modalidadGrado !== egrModalidadFilter) {
          return false
        }
      }
      if (!query) return true

      const nombre = normalizeToken(`${item.nombres} ${item.apellidos}`)
      const apellidosNombre = normalizeToken(
        `${item.apellidos} ${item.nombres}`,
      )
      const expediente = normalizeToken(item.expediente)
      const cedula = normalizeToken(item.cedula)
      const cedulaPlain = stripCedula(item.cedula)

      return (
        nombre.includes(query) ||
        apellidosNombre.includes(query) ||
        expediente.includes(query) ||
        cedula.includes(query) ||
        (plainCedula !== '' && cedulaPlain.includes(plainCedula))
      )
    })
  }, [egresoBaseList, egrSearch, egrProgramaFilter, egrModalidadFilter])

  const hasMovFilters = Boolean(
    movSearch.trim() || movTipoFilter || movEstadoFilter || movProgramaFilter,
  )
  const hasEgrFilters = Boolean(
    egrSearch.trim() ||
      egrProgramaFilter ||
      egrModalidadFilter ||
      mostrarTodosCursantes,
  )

  const viewingMovimientoItem = useMemo(() => {
    if (!viewingMovRef) return null
    const participante = participantes.find(
      (p) => p.id === viewingMovRef.participanteId,
    )
    if (!participante) return null
    const movimiento = participante.movimientos.find(
      (m) => m.id === viewingMovRef.movimientoId,
    )
    if (!movimiento) return null
    return { participante, movimiento }
  }, [participantes, viewingMovRef])

  const viewingEgresoParticipante = viewingEgresoId
    ? (participantes.find((p) => p.id === viewingEgresoId) ?? null)
    : null

  const activeExportRegistros =
    activeTab === 'egreso' ? filteredEgreso : filteredMovimientos

  const handleSaveNuevoMovimiento = (participanteId, movimientoData) => {
    registrarMovimiento(participanteId, movimientoData)
    setIsMovFormOpen(false)
    setActiveTab('movimientos')
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      {/* Encabezado */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Movimientos y Egreso
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            Gestión de retiros, reingresos, cambios de programa, reconocimientos
            de créditos y verificación de requisitos para grado.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsExportOpen(true)}
            disabled={activeExportRegistros.length === 0}
            className="shrink-0"
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Reporte</span>
          </Button>

          <Button
            variant="primary"
            size="md"
            onClick={() => setIsMovFormOpen(true)}
            className="shrink-0"
          >
            <FilePlus2 size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Registrar Movimiento</span>
          </Button>
        </div>
      </div>

      {/* Resumen estadístico desplegable */}
      <section
        aria-label="Resumen de movimientos académicos y egreso"
        className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
      >
        <button
          type="button"
          onClick={() => setIsSummaryOpen((prev) => !prev)}
          aria-expanded={isSummaryOpen}
          aria-controls="movimientos-resumen-panel"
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
              <span>Resumen de movimientos y egreso</span>
            </span>

            {!isSummaryOpen && (
              <span className="text-xs text-ink-muted tabular-nums">
                Pendientes: {summary.pendientes} · Resueltos:{' '}
                {summary.resueltos} · Candidatos a grado: {summary.candidatos} ·
                Egresados: {summary.egresados}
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
            id="movimientos-resumen-panel"
            className="grid grid-cols-2 divide-x divide-y divide-edge border-t border-edge sm:grid-cols-4 sm:divide-y-0"
          >
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Solicitudes Pendientes
              </p>
              <p
                className={cn(
                  'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
                  summary.pendientes > 0 ? 'text-warning' : 'text-ink',
                )}
              >
                {summary.pendientes}
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Movimientos Resueltos
              </p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
                {summary.resueltos}
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Candidatos a Grado
              </p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-info tabular-nums">
                {summary.candidatos}
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Egresados Formalizados
              </p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-success tabular-nums">
                {summary.egresados}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Selector de pestañas */}
      <div
        role="tablist"
        aria-label="Secciones de Movimientos y Egreso"
        className="inline-flex flex-wrap gap-1 rounded-[var(--radius-lg)] border border-edge bg-surface p-1 shadow-xs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'movimientos'}
          onClick={() => setActiveTab('movimientos')}
          className={cn(
            'inline-flex items-center gap-2 rounded-[var(--radius-md)] px-3.5 py-2 text-sm font-medium transition-colors duration-150',
            activeTab === 'movimientos'
              ? 'bg-brand text-on-brand shadow-xs'
              : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
          )}
        >
          <ArrowLeftRight size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Movimientos Académicos</span>
          <span
            className={cn(
              'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
              activeTab === 'movimientos'
                ? 'bg-on-brand/15 text-on-brand'
                : 'bg-warning-bg text-warning',
            )}
          >
            {summary.pendientes} pend.
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'egreso'}
          onClick={() => setActiveTab('egreso')}
          className={cn(
            'inline-flex items-center gap-2 rounded-[var(--radius-md)] px-3.5 py-2 text-sm font-medium transition-colors duration-150',
            activeTab === 'egreso'
              ? 'bg-brand text-on-brand shadow-xs'
              : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
          )}
        >
          <Award size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Egreso y Grado</span>
          <span
            className={cn(
              'rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
              activeTab === 'egreso'
                ? 'bg-on-brand/15 text-on-brand'
                : 'bg-surface-subtle text-ink-secondary',
            )}
          >
            {summary.candidatos + summary.egresados}
          </span>
        </button>
      </div>

      {/* PESTAÑA 1: MOVIMIENTOS ACADÉMICOS */}
      {activeTab === 'movimientos' && (
        <div role="tabpanel" className="space-y-4">
          <section
            aria-label="Filtros de movimientos académicos"
            className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="md:col-span-4">
                <label
                  htmlFor="mov-search"
                  className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
                >
                  Buscar por código, cédula o participante
                </label>
                <div className="relative">
                  <Search
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
                  />
                  <Input
                    id="mov-search"
                    type="search"
                    value={movSearch}
                    onChange={(e) => setMovSearch(e.target.value)}
                    placeholder="Ej. MOV-007, Ramírez o V-18.340"
                    className="pr-9 pl-9"
                  />
                  {movSearch && (
                    <button
                      type="button"
                      onClick={() => setMovSearch('')}
                      aria-label="Limpiar búsqueda"
                      className="absolute inset-y-0 right-0 flex w-9 items-center justify-center rounded-r-[var(--radius-md)] text-ink-muted hover:text-ink"
                    >
                      <X size={14} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="md:col-span-3">
                <label
                  htmlFor="mov-filter-tipo"
                  className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
                >
                  Tipo de Movimiento
                </label>
                <select
                  id="mov-filter-tipo"
                  value={movTipoFilter}
                  onChange={(e) => setMovTipoFilter(e.target.value)}
                  className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
                >
                  <option value="">Todos los tipos</option>
                  {TIPOS_MOVIMIENTO.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <label
                  htmlFor="mov-filter-programa"
                  className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
                >
                  Programa
                </label>
                <select
                  id="mov-filter-programa"
                  value={movProgramaFilter}
                  onChange={(e) => setMovProgramaFilter(e.target.value)}
                  className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
                >
                  <option value="">Todos los programas</option>
                  {NOMBRES_PROGRAMAS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="mov-filter-estado"
                  className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
                >
                  Estado
                </label>
                <select
                  id="mov-filter-estado"
                  value={movEstadoFilter}
                  onChange={(e) => setMovEstadoFilter(e.target.value)}
                  className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
                >
                  <option value="">Todos</option>
                  {ESTADOS_SOLICITUD.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
              <span className="tabular-nums">
                Mostrando{' '}
                <strong className="text-ink">
                  {filteredMovimientos.length}
                </strong>{' '}
                de <strong className="text-ink">{allMovimientos.length}</strong>{' '}
                movimientos
              </span>

              {hasMovFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setMovSearch('')
                    setMovTipoFilter('')
                    setMovEstadoFilter('')
                    setMovProgramaFilter('')
                  }}
                  className="inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover"
                >
                  <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Limpiar filtros</span>
                </button>
              )}
            </div>
          </section>

          <section
            aria-label="Tabla de movimientos académicos"
            className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
          >
            {filteredMovimientos.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-sm font-medium text-ink">
                  No se encontraron movimientos con los filtros actuales.
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Puedes limpiar los filtros o registrar una nueva solicitud.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[960px] border-collapse text-left text-sm">
                  <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                    <tr>
                      <th className="px-4 py-3">Solicitud</th>
                      <th className="px-4 py-3">Participante</th>
                      <th className="px-4 py-3">Movimiento</th>
                      <th className="px-4 py-3">Motivo / Detalle</th>
                      <th className="px-4 py-3">Estado</th>
                      <th className="px-4 py-3 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-edge">
                    {filteredMovimientos.map(({ participante, movimiento }) => (
                      <tr
                        key={`${participante.id}-${movimiento.id}`}
                        className="transition-colors duration-150 hover:bg-surface-subtle/60"
                      >
                        <td className="px-4 py-3 align-top font-mono text-xs tabular-nums">
                          <p className="font-semibold text-ink">
                            {movimiento.id}
                          </p>
                          <p className="mt-0.5 text-ink-muted">
                            {movimiento.fechaSolicitud}
                          </p>
                          <p className="text-[11px] text-ink-muted">
                            Período {movimiento.periodo}
                          </p>
                        </td>

                        <td className="px-4 py-3 align-top">
                          <p className="font-medium text-ink">
                            {getApellidosYNombres(participante)}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
                            {participante.cedula}
                          </p>
                          <p className="mt-0.5 max-w-[230px] truncate text-xs text-ink-secondary">
                            {participante.programa}
                          </p>
                        </td>

                        <td className="px-4 py-3 align-top">
                          <TipoMovimientoBadge tipo={movimiento.tipo} />
                          {movimiento.causal && (
                            <p className="mt-1 text-xs text-ink-secondary">
                              {movimiento.causal}
                            </p>
                          )}
                          {movimiento.programaDestino && (
                            <p className="mt-1 max-w-[210px] truncate text-xs font-medium text-accent">
                              → {movimiento.programaDestino}
                            </p>
                          )}
                        </td>

                        <td className="px-4 py-3 align-top">
                          <p className="line-clamp-2 max-w-[300px] text-xs leading-relaxed text-ink-secondary">
                            {movimiento.motivo}
                          </p>
                          {movimiento.resolucion && (
                            <p className="mt-1 line-clamp-1 max-w-[300px] text-[11px] text-ink-muted">
                              Resolución: {movimiento.resolucion}
                            </p>
                          )}
                        </td>

                        <td className="px-4 py-3 align-top">
                          <EstadoSolicitudBadge estado={movimiento.estado} />
                          {movimiento.fechaResolucion && (
                            <p className="mt-1 font-mono text-[11px] text-ink-muted tabular-nums">
                              {movimiento.fechaResolucion}
                            </p>
                          )}
                        </td>

                        <td className="px-4 py-3 text-right align-top">
                          <Button
                            variant={
                              movimiento.estado === 'Pendiente'
                                ? 'secondary'
                                : 'ghost'
                            }
                            size="sm"
                            onClick={() =>
                              setViewingMovRef({
                                participanteId: participante.id,
                                movimientoId: movimiento.id,
                              })
                            }
                          >
                            <Eye
                              size={14}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>
                              {movimiento.estado === 'Pendiente'
                                ? 'Resolver'
                                : 'Ver'}
                            </span>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* PESTAÑA 2: EGRESO Y GRADO */}
      {activeTab === 'egreso' && (
        <div role="tabpanel" className="space-y-4">
          <section
            aria-label="Filtros de egreso y grado"
            className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="md:col-span-5">
                <label
                  htmlFor="egr-search"
                  className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
                >
                  Buscar candidato o egresado
                </label>
                <div className="relative">
                  <Search
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
                  />
                  <Input
                    id="egr-search"
                    type="search"
                    value={egrSearch}
                    onChange={(e) => setEgrSearch(e.target.value)}
                    placeholder="Ej. Becerra, Sánchez o EXP-2023"
                    className="pr-9 pl-9"
                  />
                  {egrSearch && (
                    <button
                      type="button"
                      onClick={() => setEgrSearch('')}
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
                  htmlFor="egr-filter-programa"
                  className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
                >
                  Programa de Postgrado
                </label>
                <select
                  id="egr-filter-programa"
                  value={egrProgramaFilter}
                  onChange={(e) => setEgrProgramaFilter(e.target.value)}
                  className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
                >
                  <option value="">Todos los programas</option>
                  {NOMBRES_PROGRAMAS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <label
                  htmlFor="egr-filter-modalidad"
                  className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
                >
                  Modalidad de Grado
                </label>
                <select
                  id="egr-filter-modalidad"
                  value={egrModalidadFilter}
                  onChange={(e) => setEgrModalidadFilter(e.target.value)}
                  className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
                >
                  <option value="">Todas</option>
                  {MODALIDADES_GRADO.map((mod) => (
                    <option key={mod} value={mod}>
                      {mod}
                    </option>
                  ))}
                  <option value="SIN_DEFINIR">Por definir</option>
                </select>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
              <div className="flex flex-wrap items-center gap-4">
                <span className="tabular-nums">
                  Mostrando{' '}
                  <strong className="text-ink">{filteredEgreso.length}</strong>{' '}
                  registros
                </span>

                <label className="inline-flex cursor-pointer items-center gap-2 text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={mostrarTodosCursantes}
                    onChange={(e) => setMostrarTodosCursantes(e.target.checked)}
                    className="h-3.5 w-3.5 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
                  />
                  <span>Incluir todos los cursantes activos</span>
                </label>
              </div>

              {hasEgrFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setEgrSearch('')
                    setEgrProgramaFilter('')
                    setEgrModalidadFilter('')
                    setMostrarTodosCursantes(false)
                  }}
                  className="inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover"
                >
                  <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Limpiar filtros</span>
                </button>
              )}
            </div>
          </section>

          <section
            aria-label="Tabla de candidatos a grado y egresados"
            className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
          >
            {filteredEgreso.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-sm font-medium text-ink">
                  No se encontraron candidatos o egresados con los filtros
                  actuales.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[960px] border-collapse text-left text-sm">
                  <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                    <tr>
                      <th className="px-4 py-3">Participante</th>
                      <th className="px-4 py-3">Programa y Avance</th>
                      <th className="px-4 py-3">Modalidad / Fecha</th>
                      <th className="px-4 py-3">Requisitos de Grado</th>
                      <th className="px-4 py-3">Condición</th>
                      <th className="px-4 py-3 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-edge">
                    {filteredEgreso.map((item) => {
                      const req = item._reqGrado
                      const pct = Math.round((req.completed / req.total) * 100)

                      return (
                        <tr
                          key={item.id}
                          className="transition-colors duration-150 hover:bg-surface-subtle/60"
                        >
                          <td className="px-4 py-3 align-top">
                            <p className="font-medium text-ink">
                              {getApellidosYNombres(item)}
                            </p>
                            <div className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-ink-muted tabular-nums">
                              <span>{item.cedula}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.expediente}</span>
                            </div>
                          </td>

                          <td className="px-4 py-3 align-top">
                            <p className="max-w-[260px] font-medium text-ink">
                              {item.programa}
                            </p>
                            <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                              Cohorte {item.cohorte} ·{' '}
                              {item.trayectoria.unidadesCreditoAprobadas}/
                              {item._programaCfg.ucMinimas} UC · Índice{' '}
                              {item.trayectoria.indiceAcademico.toFixed(2)}
                            </p>
                          </td>

                          <td className="px-4 py-3 align-top text-xs">
                            <p className="font-medium text-ink">
                              {item.egreso.modalidadGrado || 'Por definir'}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] text-ink-muted tabular-nums">
                              {item.egreso.fechaEgreso
                                ? `Egreso: ${item.egreso.fechaEgreso}`
                                : 'Fecha pendiente'}
                            </p>
                          </td>

                          <td className="px-4 py-3 align-top">
                            <div className="w-36">
                              <div className="flex items-baseline justify-between text-xs tabular-nums">
                                <span className="font-semibold text-ink">
                                  {req.completed} / {req.total}
                                </span>
                                <span
                                  className={cn(
                                    'text-[11px] font-medium',
                                    req.isComplete
                                      ? 'text-success'
                                      : 'text-ink-muted',
                                  )}
                                >
                                  {pct}%
                                </span>
                              </div>
                              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-edge">
                                <div
                                  className={cn(
                                    'h-full rounded-full transition-[width] duration-200',
                                    req.isComplete
                                      ? 'bg-success'
                                      : 'bg-accent',
                                  )}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          </td>

                          <td className="px-4 py-3 align-top">
                            <CondicionBadge
                              condicion={item.condicionAcademica}
                            />
                          </td>

                          <td className="px-4 py-3 text-right align-top">
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => setViewingEgresoId(item.id)}
                            >
                              <ClipboardCheck
                                size={14}
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              <span>Verificar</span>
                            </Button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Modales */}
      {isMovFormOpen && (
        <MovimientoFormModal
          participantes={participantes}
          onClose={() => setIsMovFormOpen(false)}
          onSave={handleSaveNuevoMovimiento}
        />
      )}

      {viewingMovimientoItem && (
        <MovimientoDetalleModal
          key={`${viewingMovimientoItem.participante.id}-${viewingMovimientoItem.movimiento.id}`}
          item={viewingMovimientoItem}
          onClose={() => setViewingMovRef(null)}
          onResolver={resolverMovimiento}
        />
      )}

      {viewingEgresoParticipante && (
        <EgresoDetalleModal
          key={viewingEgresoParticipante.id}
          participante={viewingEgresoParticipante}
          onClose={() => setViewingEgresoId(null)}
          onToggleRequisito={toggleRequisitoGrado}
          onActualizarEgreso={actualizarEgreso}
        />
      )}

      {isExportOpen && (
        <ExportarMovimientosEgresoModal
          key={activeTab}
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          mode={activeTab}
          registros={activeExportRegistros}
        />
      )}
    </div>
  )
}
