import { useCallback, useMemo } from 'react'
import { useSyncedSearchQuery } from '../../../hooks/useSyncedSearchQuery'
import { getNombreCompleto } from '../../../utils/personFormatters'
import { matchesSearchQuery } from '../../../utils/search'
import {
  filterExpedientesPorFase,
  getReglasNivel,
} from '../utils/investigacionSelectors'

export const TABS_ENTREVISTAS = [
  { id: 'todas', label: 'Todos los expedientes', estados: null },
  {
    id: 'jurado',
    label: 'Pendientes por jurado',
    estados: ['Jurado por Designar'],
  },
  {
    id: 'revision',
    label: 'En revisión de proyecto',
    estados: ['Proyecto en Revisión', 'Correcciones de Proyecto'],
  },
  {
    id: 'entrevista',
    label: 'En entrevista privada',
    estados: ['Rústico en Revisión', 'Entrevista Privada'],
  },
  {
    id: 'aptas',
    label: 'Aptos para defensa',
    estados: ['Apto para Defensa'],
  },
]

const VALID_TABS = new Set(TABS_ENTREVISTAS.map((t) => t.id))

const ETAPA_FORMAL_MAP = {
  'Jurado por Designar': 'Jurado por designar',
  'Proyecto en Revisión': 'Proyecto en revisión',
  'Correcciones de Proyecto': 'Correcciones de proyecto',
  'Rústico en Revisión': 'Rústico en revisión',
  'Entrevista Privada': 'Entrevista privada',
  'Apto para Defensa': 'Apto para defensa',
}

export function formatEtapaFormal(estado) {
  return ETAPA_FORMAL_MAP[estado] ?? estado
}

function contarDiasHabiles(fromDate, toDate) {
  const start = new Date(
    fromDate.getFullYear(),
    fromDate.getMonth(),
    fromDate.getDate(),
  )
  const end = new Date(
    toDate.getFullYear(),
    toDate.getMonth(),
    toDate.getDate(),
  )
  if (start.getTime() === end.getTime()) return 0

  const forward = end > start
  const cursor = new Date(start)
  let count = 0

  while (forward ? cursor < end : cursor > end) {
    cursor.setDate(cursor.getDate() + (forward ? 1 : -1))
    const day = cursor.getDay()
    if (day !== 0 && day !== 6) count += 1
  }

  return forward ? count : -count
}

export function getPlazoResumen(expediente, referenceDate = new Date()) {
  const reglas = getReglasNivel(expediente?.nivel)
  const estado = expediente?.estado
  const plazos = expediente?.plazos ?? {}

  let fechaLimite = null
  if (estado === 'Proyecto en Revisión') {
    fechaLimite = plazos.fechaLimiteRevisionProyecto
  } else if (estado === 'Correcciones de Proyecto') {
    fechaLimite = plazos.fechaLimiteCorreccionProyecto
  } else if (estado === 'Rústico en Revisión') {
    fechaLimite = plazos.fechaLimiteEntregaRusticos
  } else if (estado === 'Entrevista Privada' || estado === 'Apto para Defensa') {
    fechaLimite = plazos.fechaLimiteDefensa
  }

  if (!fechaLimite) {
    if (estado === 'Jurado por Designar') {
      return {
        texto: `${reglas.diasHabilesRevisionProyecto} días hábiles`,
        vencido: false,
      }
    }
    return { texto: 'Sin plazo pendiente', vencido: false }
  }

  const target = new Date(`${fechaLimite}T00:00:00`)
  const diasHabiles = contarDiasHabiles(referenceDate, target)

  if (diasHabiles < 0) {
    return { texto: 'Plazo vencido', vencido: true }
  }
  if (diasHabiles === 0) {
    return { texto: 'Vence hoy', vencido: false }
  }

  const unidad = diasHabiles === 1 ? 'día hábil' : 'días hábiles'
  const texto =
    estado === 'Correcciones de Proyecto'
      ? `${diasHabiles} ${unidad} para correcciones`
      : `${diasHabiles} ${unidad}`

  return { texto, vencido: false }
}

export function getJuradoDetalle(expediente) {
  const principalesActivos = (expediente?.jurado?.principales ?? []).filter(
    (m) => !m.inhibido,
  )
  const suplentesActivos = (expediente?.jurado?.suplentes ?? []).filter(
    (m) => !m.inhibido,
  )

  if (principalesActivos.length === 0) {
    return {
      designado: false,
      presidente: null,
      principales: [],
      suplentesTexto: 'Sin suplentes',
    }
  }

  const presidenteIndex = principalesActivos.findIndex(
    (m) => m.rolJurado === 'Presidente',
  )
  const idxPres = presidenteIndex >= 0 ? presidenteIndex : 0
  const presidenteItem = principalesActivos[idxPres]
  const otrosPrincipales = principalesActivos.filter(
    (_, index) => index !== idxPres,
  )

  const totalSuplentes = suplentesActivos.length
  const suplentesTexto =
    totalSuplentes === 0
      ? 'Sin suplentes'
      : totalSuplentes === 1
        ? '1 suplente'
        : `${totalSuplentes} suplentes`

  return {
    designado: true,
    presidente: {
      nombre: getNombreCompleto(presidenteItem),
      esExterno: presidenteItem.procedencia === 'Externo',
    },
    principales: otrosPrincipales.map((m) => ({
      nombre: getNombreCompleto(m),
      esExterno: m.procedencia === 'Externo',
    })),
    suplentesTexto,
  }
}

export function useEntrevistasRevisionesView(
  expedientes,
  programaSeleccionado,
) {
  const {
    searchParams,
    setSearchParams,
    searchQuery,
    setSearchQuery,
    clearSearchDraft,
  } = useSyncedSearchQuery('buscar')
  const paramTab = searchParams.get('tab') ?? ''
  const activeTab = VALID_TABS.has(paramTab) ? paramTab : 'todas'

  const setActiveTab = useCallback(
    (nextTab) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (nextTab && nextTab !== 'todas' && VALID_TABS.has(nextTab)) {
            next.set('tab', nextTab)
          } else {
            next.delete('tab')
          }
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const expedientesFase = useMemo(
    () => filterExpedientesPorFase(expedientes, 'revisiones'),
    [expedientes],
  )

  const countByPrograma = useMemo(() => {
    const map = new Map()
    for (const item of expedientesFase) {
      map.set(item.programa, (map.get(item.programa) ?? 0) + 1)
    }
    return map
  }, [expedientesFase])

  const programExpedientes = useMemo(() => {
    if (!programaSeleccionado) return []
    return expedientesFase.filter((item) => item.programa === programaSeleccionado)
  }, [expedientesFase, programaSeleccionado])

  const tabCounts = useMemo(() => {
    const counts = { todas: programExpedientes.length }
    for (const tab of TABS_ENTREVISTAS) {
      if (!tab.estados) continue
      counts[tab.id] = programExpedientes.filter((item) =>
        tab.estados.includes(item.estado),
      ).length
    }
    return counts
  }, [programExpedientes])

  const filteredList = useMemo(() => {
    const tabConfig = TABS_ENTREVISTAS.find((t) => t.id === activeTab)
    return programExpedientes.filter((item) => {
      if (tabConfig?.estados && !tabConfig.estados.includes(item.estado)) {
        return false
      }

      return matchesSearchQuery(searchQuery, item.participante, [
        item.codigo,
        item.titulo,
        item.programa,
        getNombreCompleto(item.tutor),
      ])
    })
  }, [programExpedientes, activeTab, searchQuery])

  const hasActiveFilters = Boolean(searchQuery.trim() || activeTab !== 'todas')

  const resetFilters = useCallback(() => {
    clearSearchDraft()
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('tab')
        next.delete('buscar')
        return next
      },
      { replace: true },
    )
  }, [clearSearchDraft, setSearchParams])

  return {
    countByPrograma,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    tabCounts,
    filteredList,
    hasActiveFilters,
    resetFilters,
  }
}
