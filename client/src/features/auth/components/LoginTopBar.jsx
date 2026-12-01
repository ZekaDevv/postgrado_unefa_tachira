import { ShieldCheck } from 'lucide-react'
import { UnefaCrest } from './UnefaCrest'

export function LoginTopBar() {
  return (
    <header className="relative z-10 w-full border-b border-on-brand/10 bg-navy-900/95 shadow-sm backdrop-blur-xs">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3.5">
          <UnefaCrest size="sm" className="ring-2 ring-on-brand/20" />
          <div className="min-w-0">
            <p className="truncate font-sans text-xs font-bold tracking-wider text-on-brand uppercase sm:text-sm">
              Universidad Nacional Experimental Politécnica
            </p>
            <p className="truncate text-[11px] font-medium text-on-brand/80 sm:text-xs">
              De la Fuerza Armada Nacional Bolivariana — Núcleo Táchira
            </p>
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-2 rounded-[var(--radius-md)] border border-on-brand/15 bg-navy-950/40 px-3 py-1.5 text-xs font-medium text-on-brand/90 md:flex">
          <ShieldCheck
            size={15}
            strokeWidth={1.75}
            aria-hidden="true"
            className="text-on-brand/80"
          />
          <span>Portal Institucional</span>
        </div>
      </div>
    </header>
  )
}
