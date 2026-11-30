import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { cn } from '../../../utils/cn'
import { NAVIGATION_ITEMS } from '../constants/navigation'
import { SidebarFooter } from './SidebarFooter'
import { SidebarNavItem } from './SidebarNavItem'

export function SidebarContent({
  collapsedMode,
  isDrawer = false,
  activeSectionId,
  openSections,
  flyoutSectionId,
  user,
  isDark,
  isUserMenuOpen,
  isProfileActive,
  onCloseMobile,
  onToggleCollapseClick,
  onToggleSection,
  onOpenFlyout,
  onToggleTheme,
  onToggleUserMenu,
  onNavigate,
  onLogoutClick,
}) {
  return (
    <div
      data-sidebar=""
      className="flex h-full flex-col bg-sidebar text-ink-sidebar"
    >
      <div
        className={cn(
          'flex h-16 shrink-0 items-center border-b border-edge-sidebar',
          collapsedMode ? 'justify-center px-2' : 'justify-between gap-2 px-4',
        )}
      >
        {!collapsedMode && (
          <div className="min-w-0 flex-1">
            <span className="block truncate font-brand text-[15px] font-semibold tracking-tight text-ink-sidebar-active">
              Postgrado UNEFA Táchira
            </span>
          </div>
        )}

        {isDrawer ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Cerrar menú de navegación"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge-sidebar bg-sidebar-hover/60 text-ink-sidebar transition-colors duration-150 hover:bg-sidebar-hover hover:text-ink-sidebar-active"
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapseClick}
            aria-label={
              collapsedMode
                ? 'Expandir barra lateral'
                : 'Colapsar barra lateral'
            }
            aria-expanded={!collapsedMode}
            title={collapsedMode ? 'Expandir menú' : 'Colapsar menú'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge-sidebar bg-sidebar-hover/60 text-ink-sidebar transition-colors duration-150 hover:bg-sidebar-hover hover:text-ink-sidebar-active"
          >
            {collapsedMode ? (
              <PanelLeftOpen size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <nav
        aria-label="Menú principal"
        className="flex-1 overflow-y-auto px-2.5 py-4"
      >
        <ul className="flex flex-col gap-1">
          {NAVIGATION_ITEMS.map((section) => {
            const isSectionActive = activeSectionId === section.id
            const isExpanded = Boolean(openSections[section.id])

            return (
              <SidebarNavItem
                key={section.id}
                section={section}
                isCollapsed={collapsedMode}
                isExpanded={isExpanded}
                isSectionActive={isSectionActive}
                isFlyoutOpen={collapsedMode && flyoutSectionId === section.id}
                onToggleSection={onToggleSection}
                onOpenFlyout={onOpenFlyout}
                onNavigate={onNavigate}
              />
            )
          })}
        </ul>
      </nav>

      <SidebarFooter
        collapsedMode={collapsedMode}
        user={user}
        isDark={isDark}
        isUserMenuOpen={isUserMenuOpen}
        isProfileActive={isProfileActive}
        onToggleTheme={onToggleTheme}
        onToggleUserMenu={onToggleUserMenu}
        onNavigate={onNavigate}
        onLogout={onLogoutClick}
      />
    </div>
  )
}
