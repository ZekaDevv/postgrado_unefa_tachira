import { useLocation } from 'react-router'
import { ChevronRight, Menu } from 'lucide-react'
import unefaLogo from '../../../assets/unefa.png'
import { findRouteMetaByPath } from '../constants/navigation'

export function Navbar({ onOpenMobileMenu }) {
  const { pathname } = useLocation()
  const routeMeta = findRouteMetaByPath(pathname)

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-edge/80 bg-surface/90 px-4 shadow-xs backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Abrir menú lateral"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink lg:hidden"
        >
          <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <nav
          aria-label="Ubicación actual"
          className="flex min-w-0 items-center gap-2 text-sm"
        >
          {routeMeta?.sectionLabel ? (
            <>
              <span className="hidden truncate rounded-[var(--radius-sm)] bg-surface-subtle px-2 py-0.5 text-xs font-medium text-ink-secondary sm:inline">
                {routeMeta.sectionLabel}
              </span>
              <ChevronRight
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="hidden shrink-0 text-ink-muted sm:inline"
              />
              <span className="truncate font-semibold tracking-tight text-ink">
                {routeMeta.label}
              </span>
            </>
          ) : (
            <span className="truncate font-semibold tracking-tight text-ink">
              {routeMeta?.label ?? 'Postgrado UNEFA Táchira'}
            </span>
          )}
        </nav>
      </div>

      {/* Distintivo institucional sutil */}
      <div className="hidden shrink-0 items-center gap-2 rounded-full border border-edge bg-surface-subtle/70 py-1 pr-3 pl-1.5 sm:flex">
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface p-0.5 shadow-xs">
          <img
            src={unefaLogo}
            alt="Escudo de la UNEFA"
            className="h-5 w-5 object-contain"
          />
        </div>
        <span className="text-xs font-medium tracking-tight text-ink-secondary">
          UNEFA · Postgrado Táchira
        </span>
      </div>
    </header>
  )
}
