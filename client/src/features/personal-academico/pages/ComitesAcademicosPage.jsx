import { useMemo, useState } from 'react'
import {
  ProgramScopeBar,
  ProgramScopeGrid,
} from '../../../components/ui/ProgramScopeSelector'
import { ComiteProgramaCard } from '../components/comites/ComiteProgramaCard'
import { GestionComiteModal } from '../components/comites/GestionComiteModal'
import {
  CARGOS_COMITE_ART56,
  PROGRAMAS_POSTGRADO,
} from '../constants/personalAcademicoConstants'
import { usePersonalAcademico } from '../hooks/usePersonalAcademico'
import {
  PERSONAL_SCOPE_OPTIONS,
  buildPersonalProgramGroups,
  usePersonalProgramaScope,
} from '../hooks/usePersonalProgramaScope'

export function ComitesAcademicosPage() {
  const { personal, comites, updateComitePrograma } = usePersonalAcademico()
  const {
    programaSeleccionado,
    nivelPrograma,
    seleccionarPrograma,
    limpiarPrograma,
  } = usePersonalProgramaScope()
  const [gestionPrograma, setGestionPrograma] = useState('')

  const personalById = useMemo(
    () => new Map(personal.map((person) => [person.id, person])),
    [personal],
  )

  const comitesByPrograma = useMemo(
    () => new Map(comites.map((c) => [c.programa, c])),
    [comites],
  )

  const programGroups = useMemo(() => {
    const metricMap = new Map()
    for (const prog of PROGRAMAS_POSTGRADO) {
      const comite = comitesByPrograma.get(prog)
      const count = CARGOS_COMITE_ART56.filter((cargo) => {
        const id = comite?.[cargo.key] ?? ''
        return Boolean(id && personalById.has(id))
      }).length
      metricMap.set(
        prog,
        `${count}/3 integrantes · ${count === 3 ? 'Conformado' : 'Por completar'}`,
      )
    }
    return buildPersonalProgramGroups(metricMap)
  }, [comitesByPrograma, personalById])

  if (!programaSeleccionado) {
    return (
      <ProgramScopeGrid
        title="Comités Académicos"
        groups={programGroups}
        onSelect={seleccionarPrograma}
      />
    )
  }

  const comiteEnGestion = gestionPrograma
    ? (comitesByPrograma.get(gestionPrograma) ?? null)
    : null

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Comités Académicos
        </h1>
      </div>

      <ProgramScopeBar
        badgeLabel={nivelPrograma}
        selectedValue={programaSeleccionado}
        selectedLabel={programaSeleccionado}
        options={PERSONAL_SCOPE_OPTIONS}
        onSelect={seleccionarPrograma}
        onClear={limpiarPrograma}
      />

      <ComiteProgramaCard
        programa={programaSeleccionado}
        comite={comitesByPrograma.get(programaSeleccionado)}
        personalById={personalById}
        onGestionar={setGestionPrograma}
      />

      <GestionComiteModal
        programa={gestionPrograma}
        comiteActual={comiteEnGestion}
        personal={personal}
        onClose={() => setGestionPrograma('')}
        onSave={updateComitePrograma}
      />
    </div>
  )
}
