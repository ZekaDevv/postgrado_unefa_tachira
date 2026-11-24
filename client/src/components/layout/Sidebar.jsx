import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { ChevronDown, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { NAVIGATION_ITEMS } from '../../config/navigation'
import { cn } from '../../utils/cn'

function findSectionIdByPath(pathname) {
  const match = NAVIGATION_ITEMS.find((section) =>
    section.children.some((child) => pathname === child.path),
  )
  return match?.id ?? null
}

function SidebarNavItem({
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
          'group flex w-full items-center rounded-[var(--radius-md)] text-left text-sm font-medium transition-colors duration-150',
          isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5',
          isSectionActive || isFlyoutOpen
            ? 'bg-sidebar-active text-on-brand'
            : 'text-ink-sidebar/85 hover:bg-sidebar-hover hover:text-on-brand',
        )}
      >
        <Icon
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
          className={cn(
            'shrink-0 transition-colors duration-150',
            isSectionActive || isFlyoutOpen
              ? 'text-accent'
              : 'text-ink-sidebar-muted group-hover:text-ink-sidebar',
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
                isExpanded && 'rotate-180 text-ink-sidebar',
              )}
            />
          </>
        )}
      </button>

      {/* Submenú desplegable en modo expandido */}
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
                          ? 'bg-accent/20 font-medium text-on-brand'
                          : 'text-ink-sidebar-muted hover:bg-sidebar-hover hover:text-ink-sidebar',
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

export function Sidebar({
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
}) {
  const { pathname } = useLocation()
  const activeSectionId = findSectionIdByPath(pathname)

  const [openSections, setOpenSections] = useState(() => ({
    [activeSectionId || NAVIGATION_ITEMS[0].id]: true,
  }))
  const [flyout, setFlyout] = useState(null)
  const flyoutRef = useRef(null)

  const handleToggleSection = useCallback((sectionId) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }))
  }, [])

  const handleOpenFlyout = useCallback((section, triggerElement) => {
    setFlyout((prev) => {
      if (prev?.section.id === section.id) return null
      const rect = triggerElement.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const estimatedHeight = section.children.length * 38 + 56
      const top = Math.min(
        Math.max(12, rect.top),
        Math.max(12, viewportHeight - estimatedHeight - 16),
      )
      return {
        section,
        top,
        left: rect.right + 10,
      }
    })
  }, [])

  const handleToggleCollapseClick = useCallback(() => {
    setFlyout(null)
    onToggleCollapse()
  }, [onToggleCollapse])

  const handleNavigate = useCallback(() => {
    setFlyout(null)
    onCloseMobile()
  }, [onCloseMobile])

  // Cerrar flyout al hacer clic fuera o presionar Escape
  useEffect(() => {
    if (!flyout) return undefined

    const handlePointerDown = (event) => {
      if (flyoutRef.current?.contains(event.target)) return
      const trigger = event.target.closest?.('[data-flyout-trigger]')
      if (trigger?.getAttribute('data-flyout-trigger') === flyout.section.id) {
        return
      }
      setFlyout(null)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setFlyout(null)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [flyout])

  // Cerrar drawer móvil con tecla Escape
  useEffect(() => {
    if (!isMobileOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCloseMobile()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMobileOpen, onCloseMobile])

  const renderSidebarContent = (collapsedMode, isDrawer = false) => (
    <div className="flex h-full flex-col bg-sidebar text-ink-sidebar">
      {/* Encabezado de la Sidebar: Título + Botón Colapsar/Expandir */}
      <div
        className={cn(
          'flex h-16 shrink-0 items-center border-b border-edge-sidebar',
          collapsedMode ? 'justify-center px-2' : 'justify-between gap-2 px-4',
        )}
      >
        {!collapsedMode && (
          <div className="min-w-0 flex-1">
            <span className="block truncate font-serif text-[15px] font-semibold tracking-tight text-on-brand">
              Postgrado UNEFA Táchira
            </span>
          </div>
        )}

        {isDrawer ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Cerrar menú de navegación"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge-sidebar bg-sidebar-hover/60 text-ink-sidebar transition-colors duration-150 hover:bg-sidebar-hover hover:text-on-brand"
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleToggleCollapseClick}
            aria-label={
              collapsedMode
                ? 'Expandir barra lateral'
                : 'Colapsar barra lateral'
            }
            aria-expanded={!collapsedMode}
            title={collapsedMode ? 'Expandir menú' : 'Colapsar menú'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge-sidebar bg-sidebar-hover/60 text-ink-sidebar transition-colors duration-150 hover:bg-sidebar-hover hover:text-on-brand"
          >
            {collapsedMode ? (
              <PanelLeftOpen size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Lista de módulos */}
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
                isFlyoutOpen={
                  collapsedMode && flyout?.section.id === section.id
                }
                onToggleSection={handleToggleSection}
                onOpenFlyout={handleOpenFlyout}
                onNavigate={handleNavigate}
              />
            )
          })}
        </ul>
      </nav>
    </div>
  )

  return (
    <>
      {/* Sidebar fija en escritorio */}
      <aside
        aria-label="Barra lateral de navegación"
        className={cn(
          'hidden h-full shrink-0 border-r border-edge-sidebar transition-[width] duration-200 ease-out lg:block',
          isCollapsed ? 'w-[72px]' : 'w-68',
        )}
      >
        {renderSidebarContent(isCollapsed, false)}
      </aside>

      {/* Flyout flotante de subitems cuando la sidebar está colapsada */}
      {isCollapsed && flyout && (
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
                  onClick={handleNavigate}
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
      )}

      {/* Drawer móvil (< lg) */}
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
            {renderSidebarContent(false, true)}
          </aside>
        </div>
      )}
    </>
  )
}
