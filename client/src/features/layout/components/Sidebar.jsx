import { useLocation } from 'react-router'
import { useTheme } from '../../../hooks/useTheme'
import { cn } from '../../../utils/cn'
import { useSidebarNavigation } from '../hooks/useSidebarNavigation'
import { SidebarContent } from './SidebarContent'
import { SidebarFlyout } from './SidebarFlyout'

const DEFAULT_USER = {
  name: 'Usuario',
  role: 'Sesión activa',
  avatarUrl: null,
}

export function Sidebar({
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
  user = DEFAULT_USER,
  onLogout,
}) {
  const { pathname } = useLocation()
  const { isDark, toggleTheme } = useTheme()

  const {
    activeSectionId,
    isProfileActive,
    openSections,
    flyout,
    flyoutRef,
    isUserMenuOpen,
    handleToggleSection,
    handleOpenFlyout,
    handleToggleUserMenu,
    handleToggleCollapseClick,
    handleNavigate,
    handleLogoutClick,
  } = useSidebarNavigation({
    pathname,
    isMobileOpen,
    onToggleCollapse,
    onCloseMobile,
    onLogout,
  })

  const sharedContentProps = {
    activeSectionId,
    openSections,
    flyoutSectionId: flyout?.section.id ?? null,
    user,
    isDark,
    isUserMenuOpen,
    isProfileActive,
    onCloseMobile,
    onToggleCollapseClick: handleToggleCollapseClick,
    onToggleSection: handleToggleSection,
    onOpenFlyout: handleOpenFlyout,
    onToggleTheme: toggleTheme,
    onToggleUserMenu: handleToggleUserMenu,
    onNavigate: handleNavigate,
    onLogoutClick: handleLogoutClick,
  }

  return (
    <>
      <aside
        aria-label="Barra lateral de navegación"
        className={cn(
          'hidden h-full shrink-0 border-r border-edge-sidebar transition-[width] duration-200 ease-out lg:block',
          isCollapsed ? 'w-[72px]' : 'w-72',
        )}
      >
        <SidebarContent
          collapsedMode={isCollapsed}
          isDrawer={false}
          {...sharedContentProps}
        />
      </aside>

      {isCollapsed && (
        <SidebarFlyout
          flyout={flyout}
          flyoutRef={flyoutRef}
          onNavigate={handleNavigate}
        />
      )}

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-navy-950/50 backdrop-blur-[2px] transition-opacity"
          />
          <aside
            aria-label="Menú lateral móvil"
            className="relative z-10 h-full w-72 max-w-[85vw] border-r border-edge-sidebar shadow-lg"
          >
            <SidebarContent
              collapsedMode={false}
              isDrawer
              {...sharedContentProps}
            />
          </aside>
        </div>
      )}
    </>
  )
}
