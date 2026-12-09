import { AreasGestionSection } from '../components/AreasGestionSection'
import { HeroInstitucional } from '../components/HeroInstitucional'
import { PieInstitucional } from '../components/PieInstitucional'
import { ProgramasAcademicosSection } from '../components/ProgramasAcademicosSection'

export function InicioPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 pb-4">
      <HeroInstitucional />
      <ProgramasAcademicosSection />
      <AreasGestionSection />
      <PieInstitucional />
    </div>
  )
}
