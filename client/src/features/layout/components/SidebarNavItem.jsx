import { NavLink } from 'react-router'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../../utils/cn'

export function SidebarNavItem({
  section,
  isCollapsed,
  isExpanded,
  isSectionActive,
  isFlyoutOpen,
  onToggleSection,
  onOpenFlyout,
  onNavigate,
}) {
  const Icon = section.icon
  const hasChildren = Boolean(section.children?.length)

  if (!hasChildren) {
    return (
      <li>
        <NavLink
          to={section.path}
          onClick={onNavigate}
          aria-label={isCollapsed ? section.label : undefined}
          title={isCollapsed ? section.label : undefined}
          className={({ isActive }) =>
            cn(
              'group relative flex w-full items-center rounded-[var(--radius-md)] text-left text-sm font-medium transition-colors duration-150',
              isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5',
              isActive
                ? 'bg-sidebar-active text-ink-sidebar-active shadow-xs'
                : 'text-ink-sidebar/85 hover:bg-sidebar-hover hover:text-ink-sidebar-active',
            )
          }
        >
          {({ isActive }) => (
            <>
              <Icon
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className={cn(
                  'shrink-0 transition-colors duration-150',
                  isActive
                    ? 'text-sidebar-accent'
                    : 'text-ink-sidebar-muted group-hover:text-ink-sidebar-active',
                )}
              />
              {!isCollapsed && (
                <span className="min-w-0 flex-1 leading-snug">
                  {section.label}
                </span>
              )}
            </>
          )}
        </NavLink>
      </li>
    )
  }

  const submenuId = `sidebar-submenu-${section.id}`

  return (
    <li>
      <button
        type="button"
        data-flyout-trigger={section.id}
        onClick={(event) => {
          if (isCollapsed) {
            onOpenFlyout(section, event.currentTarget)
          } else {
            onToggleSection(section.id)
          }
        }}
        aria-expanded={isCollapsed ? isFlyoutOpen : isExpanded}
        aria-controls={isCollapsed ? undefined : submenuId}
        aria-label={isCollapsed ? section.label : undefined}
        title={isCollapsed ? section.label : undefined}
        className={cn(
          'group relative flex w-full items-center rounded-[var(--radius-md)] text-left text-sm font-medium transition-colors duration-150',
          isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5',
          isSectionActive || isFlyoutOpen
            ? 'bg-sidebar-active text-ink-sidebar-active shadow-xs'
            : 'text-ink-sidebar/85 hover:bg-sidebar-hover hover:text-ink-sidebar-active',
        )}
      >
        <Icon
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
          className={cn(
            'shrink-0 transition-colors duration-150',
            isSectionActive || isFlyoutOpen
              ? 'text-sidebar-accent'
              : 'text-ink-sidebar-muted group-hover:text-ink-sidebar-active',
          )}
        />

        {!isCollapsed && (
          <>
            <span className="min-w-0 flex-1 leading-snug">{section.label}</span>
            <ChevronDown
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className={cn(
                'shrink-0 text-ink-sidebar-muted transition-transform duration-200',
                isExpanded && 'rotate-180 text-ink-sidebar-active',
              )}
            />
          </>
        )}
      </button>

      {!isCollapsed && (
        <div
          id={submenuId}
          className={cn(
            'grid transition-[grid-template-rows,opacity] duration-200 ease-out',
            isExpanded
              ? 'grid-rows-[1fr] opacity-100'
              : 'pointer-events-none grid-rows-[0fr] opacity-0',
          )}
        >
          <div className="overflow-hidden">
            <ul className="mt-1 ml-4 flex flex-col gap-0.5 border-l border-edge-sidebar py-1 pl-3">
              {section.children.map((child) => (
                <li key={child.id}>
                  <NavLink
                    to={child.path}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-[var(--radius-sm)] px-2.5 py-2 text-[13px] leading-snug transition-colors duration-150',
                        isActive
                          ? 'bg-sidebar-active-subtle font-medium text-ink-sidebar-active'
                          : 'text-ink-sidebar-muted hover:bg-sidebar-hover hover:text-ink-sidebar-active',
                      )
                    }
                  >
                    {child.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </li>
  )
}
