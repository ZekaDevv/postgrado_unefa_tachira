import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import unefaLogo from '../../../assets/unefa.png'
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
      {/* Cabecera institucional con escudo UNEFA y control de colapso */}
      <div
        className={cn(
          'flex h-16 shrink-0 items-center border-b border-edge-sidebar',
          collapsedMode ? 'justify-center px-2' : 'justify-between gap-2.5 px-3.5',
        )}
      >
        {!collapsedMode && (
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface p-1 shadow-xs ring-2 ring-on-brand/15">
              <img
                src={unefaLogo}
                alt="Escudo oficial de la UNEFA"
                className="h-7 w-7 object-contain"
              />
            </div>
            <div className="min-w-0 flex-1 leading-tight">
              <span className="block truncate font-serif text-[15px] font-semibold tracking-tight text-ink-sidebar-active">
                Postgrado
              </span>
              <span className="mt-0.5 block truncate text-[11px] font-medium tracking-wide text-ink-sidebar-muted">
                UNEFA · Núcleo Táchira
              </span>
            </div>
          </div>
        )}

        {isDrawer ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Cerrar menú de navegación"
            className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge-sidebar bg-sidebar-hover/40 text-ink-sidebar-muted transition-colors duration-150 hover:bg-sidebar-hover hover:text-ink-sidebar-active"
          >
            <X size={17} strokeWidth={1.75} aria-hidden="true" />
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
            className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge-sidebar bg-sidebar-hover/40 text-ink-sidebar-muted transition-colors duration-150 hover:bg-sidebar-hover hover:text-ink-sidebar-active"
          >
            {collapsedMode ? (
              <PanelLeftOpen size={17} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={17} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Navegación principal */}
      <nav
        aria-label="Menú principal"
        className="flex-1 overflow-y-auto px-2.5 py-4"
      >
        {!collapsedMode && (
          <p className="mb-2 px-3 text-[10px] font-semibold tracking-widest text-ink-sidebar-muted/75 uppercase">
            Menú principal
          </p>
        )}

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
