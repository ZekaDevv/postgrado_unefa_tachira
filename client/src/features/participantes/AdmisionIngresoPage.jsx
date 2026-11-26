import { useMemo, useState } from 'react'
import {
  BarChart3,
  ChevronDown,
  ClipboardCheck,
  Eye,
  FileDown,
  Pencil,
  RotateCcw,
  Search,
  UserPlus,
  X,
} from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { cn } from '../../utils/cn'
import {
  ESTADOS_ADMISION,
  NOMBRES_PROGRAMAS,
  ORIGENES_TITULO,
} from './participantesConstants'
import { EstadoAdmisionBadge, OrigenTituloBadge } from './ParticipanteBadges'
import { AdmisionDetalleModal } from './AdmisionDetalleModal'
import { AdmisionFormModal } from './AdmisionFormModal'
import { ExportarAdmisionModal } from './ExportarAdmisionModal'
import {
  getApellidosYNombres,
  getRecaudosAdmisionResumen,
  useParticipantes,
} from './useParticipantes'

const ESTADO_PRIORITY = {
  'Entrevista Programada': 1,
  'En Revisión': 2,
  Preinscrito: 3,
  Admitido: 4,
  'No Admitido': 5,
  Anulado: 6,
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

function isEnProcesoAdmision(estado) {
  return (
    estado === 'Preinscrito' ||
    estado === 'En Revisión' ||
    estado === 'Entrevista Programada'
  )
}

export function AdmisionIngresoPage() {
  const {
    participantes,
    addParticipante,
    updateParticipante,
    toggleRecaudoAdmision,
    cambiarEstadoAdmision,
  } = useParticipantes()

  const [isSummaryOpen, setIsSummaryOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')
  const [origenFilter, setOrigenFilter] = useState('')
  const [onlyEnProceso, setOnlyEnProceso] = useState(false)

  const [viewingId, setViewingId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const enrichedList = useMemo(() => {
    return participantes
      .map((item) => ({
        ...item,
        _recaudos: getRecaudosAdmisionResumen(item),
      }))
      .sort((a, b) => {
        const rankA = ESTADO_PRIORITY[a.admision.estado] ?? 99
        const rankB = ESTADO_PRIORITY[b.admision.estado] ?? 99
        if (rankA !== rankB) return rankA - rankB
        return String(b.fechaPreinscripcion ?? '').localeCompare(
          String(a.fechaPreinscripcion ?? ''),
        )
      })
  }, [participantes])

  const summary = useMemo(() => {
    const total = enrichedList.length
    const enProceso = enrichedList.filter((item) =>
      isEnProcesoAdmision(item.admision.estado),
    )
    const entrevistas = enrichedList.filter(
      (item) => item.admision.estado === 'Entrevista Programada',
    ).length
    const recaudosPendientes = enProceso.filter(
      (item) => !item._recaudos.isComplete,
    ).length
    const admitidos = enrichedList.filter(
      (item) => item.admision.estado === 'Admitido',
    ).length

    return {
      total,
      enProceso: enProceso.length,
      entrevistas,
      recaudosPendientes,
      admitidos,
    }
  }, [enrichedList])

  const filteredList = useMemo(() => {
    const query = normalizeToken(searchQuery)
    const plainCedula = stripCedula(searchQuery)

    return enrichedList.filter((item) => {
      if (onlyEnProceso && !isEnProcesoAdmision(item.admision.estado)) {
        return false
      }
      if (programaFilter && item.programa !== programaFilter) return false
      if (estadoFilter && item.admision.estado !== estadoFilter) return false
      if (origenFilter && item.origenTitulo !== origenFilter) return false

      if (!query) return true

      const nombreCompleto = normalizeToken(`${item.nombres} ${item.apellidos}`)
      const apellidosNombres = normalizeToken(
        `${item.apellidos} ${item.nombres}`,
      )
      const expediente = normalizeToken(item.expediente)
      const cedula = normalizeToken(item.cedula)
      const cedulaStripped = stripCedula(item.cedula)
      const universidad = normalizeToken(item.universidadOrigen)
      const titulo = normalizeToken(item.tituloPregrado)

      return (
        nombreCompleto.includes(query) ||
        apellidosNombres.includes(query) ||
        expediente.includes(query) ||
        cedula.includes(query) ||
        (plainCedula !== '' && cedulaStripped.includes(plainCedula)) ||
        universidad.includes(query) ||
        titulo.includes(query)
      )
    })
  }, [
    enrichedList,
    onlyEnProceso,
    programaFilter,
    estadoFilter,
    origenFilter,
    searchQuery,
  ])

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      programaFilter ||
      estadoFilter ||
      origenFilter ||
      onlyEnProceso,
  )

  const handleResetFilters = () => {
    setSearchQuery('')
    setProgramaFilter('')
    setEstadoFilter('')
    setOrigenFilter('')
    setOnlyEnProceso(false)
  }

  const viewingParticipante = viewingId
    ? (participantes.find((item) => item.id === viewingId) ?? null)
    : null

  const editingParticipante = editingId
    ? (participantes.find((item) => item.id === editingId) ?? null)
    : null

  const handleOpenCreate = () => {
    setEditingId(null)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (person) => {
    setEditingId(person.id)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingId(null)
  }

  const handleSaveForm = (payload) => {
    if (editingId) {
      updateParticipante(editingId, payload)
    } else {
      addParticipante(payload)
    }
    handleCloseForm()
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      {/* Encabezado */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Admisión e Ingreso
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            Registro de aspirantes, verificación de recaudos según procedencia,
            evaluación de baremo y formalización de ingreso.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={onlyEnProceso ? 'accent' : 'secondary'}
            size="md"
            onClick={() => setOnlyEnProceso((prev) => !prev)}
            aria-pressed={onlyEnProceso}
            className="shrink-0"
          >
            <ClipboardCheck size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>En Proceso</span>
            <span
              className={cn(
                'ml-0.5 rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums',
                onlyEnProceso
                  ? 'bg-on-accent/15 text-on-accent'
                  : 'bg-info-bg text-info',
              )}
            >
              {summary.enProceso}
            </span>
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsExportOpen(true)}
            disabled={filteredList.length === 0}
            className="shrink-0"
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Reporte</span>
          </Button>

          <Button
            variant="primary"
            size="md"
            onClick={handleOpenCreate}
            className="shrink-0"
          >
            <UserPlus size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Registrar Aspirante</span>
          </Button>
        </div>
      </div>

      {/* Resumen estadístico desplegable */}
      <section
        aria-label="Resumen estadístico de admisión e ingreso"
        className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
      >
        <button
          type="button"
          onClick={() => setIsSummaryOpen((prev) => !prev)}
          aria-expanded={isSummaryOpen}
          aria-controls="admision-resumen-panel"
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
              <span>Resumen de admisión</span>
            </span>

            {!isSummaryOpen && (
              <span className="text-xs text-ink-muted tabular-nums">
                Total: {summary.total} · En proceso: {summary.enProceso} ·
                Entrevistas: {summary.entrevistas} · Recaudos incompletos:{' '}
                {summary.recaudosPendientes}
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
            id="admision-resumen-panel"
            className="grid grid-cols-2 divide-x divide-y divide-edge border-t border-edge sm:grid-cols-4 sm:divide-y-0"
          >
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                En Proceso de Admisión
              </p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-ink tabular-nums">
                {summary.enProceso}{' '}
                <span className="text-xs font-normal text-ink-muted">
                  de {summary.total} registros
                </span>
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Entrevistas Programadas
              </p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-info tabular-nums">
                {summary.entrevistas}
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Recaudos Incompletos
              </p>
              <p
                className={cn(
                  'mt-0.5 text-xl font-bold tracking-tight tabular-nums',
                  summary.recaudosPendientes > 0
                    ? 'text-warning'
                    : 'text-ink',
                )}
              >
                {summary.recaudosPendientes}
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-ink-muted">
                Ingresos Formalizados
              </p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-success tabular-nums">
                {summary.admitidos}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Barra de filtros */}
      <section
        aria-label="Filtros de admisión e ingreso"
        className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-4">
            <label
              htmlFor="adm-search"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Buscar por cédula, nombre o universidad
            </label>
            <div className="relative">
              <Search
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
              />
              <Input
                id="adm-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ej. V-21.482.910, Rivas o ULA"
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
              htmlFor="adm-filter-programa"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Programa de Postgrado
            </label>
            <select
              id="adm-filter-programa"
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
              htmlFor="adm-filter-estado"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Estado
            </label>
            <select
              id="adm-filter-estado"
              value={estadoFilter}
              onChange={(e) => setEstadoFilter(e.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
            >
              <option value="">Todos</option>
              {ESTADOS_ADMISION.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="adm-filter-origen"
              className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
            >
              Procedencia
            </label>
            <select
              id="adm-filter-origen"
              value={origenFilter}
              onChange={(e) => setOrigenFilter(e.target.value)}
              className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
            >
              <option value="">Todas</option>
              {ORIGENES_TITULO.map((origen) => (
                <option key={origen} value={origen}>
                  {origen === 'UNEFA'
                    ? 'Egresado UNEFA'
                    : origen === 'Extranjero'
                      ? 'Univ. Extranjera'
                      : 'Univ. Nacional'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
          <span className="tabular-nums">
            Mostrando{' '}
            <strong className="text-ink">{filteredList.length}</strong> de{' '}
            <strong className="text-ink">{participantes.length}</strong>{' '}
            registros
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

      {/* Tabla principal de Admisión */}
      <section
        aria-label="Listado de admisión e ingreso"
        className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs"
      >
        {filteredList.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <p className="text-sm font-medium text-ink">
              No se encontraron postulaciones con los filtros aplicados.
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Ajusta los criterios o registra un nuevo aspirante.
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
            <table className="w-full min-w-[980px] border-collapse text-left text-sm">
              <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <tr>
                  <th className="px-4 py-3">Aspirante / Participante</th>
                  <th className="px-4 py-3">Programa y Cohorte</th>
                  <th className="px-4 py-3">Procedencia</th>
                  <th className="px-4 py-3">Recaudos</th>
                  <th className="px-4 py-3">Baremo / Entrevista</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-edge">
                {filteredList.map((item) => {
                  const rec = item._recaudos
                  const recPct =
                    rec.total > 0
                      ? Math.round((rec.completed / rec.total) * 100)
                      : 0

                  return (
                    <tr
                      key={item.id}
                      className="transition-colors duration-150 hover:bg-surface-subtle/60"
                    >
                      {/* Aspirante */}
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
                        <p className="max-w-[250px] font-medium text-ink">
                          {item.programa}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                          Cohorte {item.cohorte} · Preinsc.{' '}
                          {item.fechaPreinscripcion ?? '—'}
                        </p>
                      </td>

                      {/* Procedencia */}
                      <td className="px-4 py-3 align-top">
                        <OrigenTituloBadge origen={item.origenTitulo} />
                        <p className="mt-1 max-w-[210px] truncate text-xs text-ink-secondary">
                          {item.tituloPregrado || '—'}
                        </p>
                        <p className="max-w-[210px] truncate text-[11px] text-ink-muted">
                          {item.universidadOrigen || '—'}
                        </p>
                      </td>

                      {/* Recaudos */}
                      <td className="px-4 py-3 align-top">
                        <div className="w-28">
                          <div className="flex items-baseline justify-between text-xs tabular-nums">
                            <span className="font-semibold text-ink">
                              {rec.completed} / {rec.total}
                            </span>
                            <span
                              className={cn(
                                'text-[11px] font-medium',
                                rec.isComplete
                                  ? 'text-success'
                                  : 'text-warning',
                              )}
                            >
                              {rec.isComplete
                                ? 'Completo'
                                : `-${rec.total - rec.completed}`}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-edge">
                            <div
                              className={cn(
                                'h-full rounded-full transition-[width] duration-200',
                                rec.isComplete ? 'bg-success' : 'bg-warning',
                              )}
                              style={{ width: `${recPct}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Baremo / Entrevista */}
                      <td className="px-4 py-3 align-top text-xs tabular-nums">
                        <p className="font-semibold text-ink">
                          {item.admision.puntajeBaremo !== null
                            ? `Baremo: ${item.admision.puntajeBaremo} pts`
                            : 'Baremo pendiente'}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                          {item.admision.fechaEntrevista
                            ? `Entrev.: ${item.admision.fechaEntrevista}`
                            : 'Entrevista por definir'}
                        </p>
                      </td>

                      {/* Estado */}
                      <td className="px-4 py-3 align-top">
                        <EstadoAdmisionBadge estado={item.admision.estado} />
                      </td>

                      {/* Acciones */}
                      <td className="px-4 py-3 text-right align-top">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setViewingId(item.id)}
                            aria-label={`Ver expediente de admisión de ${getApellidosYNombres(item)}`}
                            title="Ver expediente y recaudos"
                          >
                            <Eye
                              size={16}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleOpenEdit(item)}
                            aria-label={`Editar registro de admisión de ${getApellidosYNombres(item)}`}
                            title="Editar datos de admisión"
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
      <AdmisionDetalleModal
        participante={viewingParticipante}
        onClose={() => setViewingId(null)}
        onEdit={(person) => {
          setViewingId(null)
          handleOpenEdit(person)
        }}
        onToggleRecaudo={toggleRecaudoAdmision}
        onCambiarEstado={cambiarEstadoAdmision}
      />

      {isFormOpen && (
        <AdmisionFormModal
          key={editingId ?? 'nuevo-aspirante'}
          participante={editingParticipante}
          onClose={handleCloseForm}
          onSave={handleSaveForm}
        />
      )}

      <ExportarAdmisionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        registros={filteredList}
      />
    </div>
  )
}
