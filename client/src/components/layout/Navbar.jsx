import { useLocation } from 'react-router'
import { ChevronRight, Menu } from 'lucide-react'
import { findRouteMetaByPath } from '../../config/navigation'

export function Navbar({ onOpenMobileMenu }) {
  const { pathname } = useLocation()
  const routeMeta = findRouteMetaByPath(pathname)

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-edge bg-surface px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Abrir menú lateral"
          className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink lg:hidden"
        >
          <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <nav
          aria-label="Ubicación actual"
          className="flex min-w-0 items-center gap-1.5 text-sm"
        >
          {routeMeta?.sectionLabel ? (
            <>
              <span className="hidden truncate text-ink-muted sm:inline">
                {routeMeta.sectionLabel}
              </span>
              <ChevronRight
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="hidden shrink-0 text-ink-muted sm:inline"
              />
              <span className="truncate font-medium text-ink">
                {routeMeta.label}
              </span>
            </>
          ) : (
            <span className="truncate font-medium text-ink">
              {routeMeta?.label ?? 'Postgrado UNEFA Táchira'}
            </span>
          )}
        </nav>
      </div>
    </header>
  )
}
