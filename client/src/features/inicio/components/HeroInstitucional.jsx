import { ArrowRight, CalendarRange } from 'lucide-react'
import { Link } from 'react-router'
import escudoFuerza from '../../../assets/escudo_fuerza.png'
import escudoUnefa from '../../../assets/unefa.png'
import unefaFondo from '../../../assets/unefa_fondo.jpg'
import {
  PANEL_CONTROL_PATHS,
  PROGRAMACION_PATHS,
} from '../../layout/constants/navigation'

export function HeroInstitucional() {
  return (
    <section
      aria-labelledby="inicio-hero-title"
      className="panel-enter relative overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-navy-950 text-on-brand shadow-md"
    >
     <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <img
          src={unefaFondo}
          alt=""
          className="h-full w-full object-cover object-[center_25%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/92 via-navy-900/82 to-navy-950/94" />
      </div>
      <div className="relative z-10 flex flex-col">
        <div className="border-b border-on-brand/15 px-5 py-4 sm:px-8 sm:py-5">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 sm:gap-6">
            <img
              src={escudoFuerza}
              alt="Escudo de la Fuerza Armada Nacional Bolivariana"
              className="h-12 w-12 shrink-0 object-contain drop-shadow-sm sm:h-16 sm:w-16"
            />

            <div className="min-w-0 text-center">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-navy-100 sm:text-xs">
                República Bolivariana de Venezuela · Ministerio del Poder
                Popular para la Defensa
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-on-brand sm:text-[13px]">
                Universidad Nacional Experimental Politécnica de la Fuerza
                Armada Nacional Bolivariana
              </p>
            </div>

            <img
              src={escudoUnefa}
              alt="Escudo de la Universidad Nacional Experimental Politécnica de la Fuerza Armada Nacional Bolivariana"
              className="h-12 w-12 shrink-0 object-contain drop-shadow-sm sm:h-16 sm:w-16"
            />
          </div>
        </div>

        <div className="px-6 py-10 text-center sm:px-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-navy-200 sm:text-xs">
              Núcleo Táchira · Coordinación de Investigación y Postgrado
            </p>

            <h1
              id="inicio-hero-title"
              className="mt-3.5 font-serif text-3xl font-semibold tracking-tight text-on-brand sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
            >
              Sistema de Gestión de Postgrado
            </h1>

            <p className="mt-3 font-serif text-base italic tracking-wide text-navy-100 sm:text-lg">
              Excelencia Educativa, Abierta al Pueblo
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to={PANEL_CONTROL_PATHS.resumenEjecutivo}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-on-brand px-5 text-sm font-semibold text-navy-950 shadow-xs transition-colors duration-150 hover:bg-navy-50"
              >
                <span>Ir al Panel de Control</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>

              <Link
                to={PROGRAMACION_PATHS.periodosOferta}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-on-brand/35 bg-navy-900/45 px-5 text-sm font-medium text-on-brand backdrop-blur-[2px] transition-colors duration-150 hover:border-on-brand/60 hover:bg-on-brand/15"
              >
                <CalendarRange
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Ver Oferta y Períodos</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative z-10 flex h-[3px] w-full overflow-hidden"
      >
        <span className="flex-1 bg-tricolor-yellow" />
        <span className="flex-1 bg-tricolor-blue" />
        <span className="flex-1 bg-tricolor-red" />
      </div>
    </section>
  )
}
