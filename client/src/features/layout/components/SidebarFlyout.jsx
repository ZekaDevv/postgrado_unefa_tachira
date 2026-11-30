import { NavLink } from 'react-router'
import { cn } from '../../../utils/cn'

export function SidebarFlyout({ flyout, flyoutRef, onNavigate }) {
  if (!flyout) return null

  return (
    <div
      ref={flyoutRef}
      role="menu"
      aria-label={flyout.section.label}
      style={{ top: `${flyout.top}px`, left: `${flyout.left}px` }}
      className="fixed z-50 hidden w-60 rounded-[var(--radius-lg)] border border-edge bg-surface-elevated p-2 shadow-lg lg:block"
    >
      <div className="border-b border-edge px-2.5 pt-1 pb-2">
        <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
          {flyout.section.label}
        </p>
      </div>
      <ul className="mt-1.5 flex flex-col gap-0.5">
        {flyout.section.children.map((child) => (
          <li key={child.id}>
            <NavLink
              to={child.path}
              role="menuitem"
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'block rounded-[var(--radius-sm)] px-2.5 py-2 text-sm transition-colors duration-150',
                  isActive
                    ? 'bg-accent-subtle font-medium text-accent'
                    : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                )
              }
            >
              {child.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
