import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import {
  ChevronDown,
  LogOut,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sun,
  User,
  X,
} from 'lucide-react'
import {
  CONFIG_ROUTE,
  NAVIGATION_ITEMS,
  PROFILE_ROUTE,
} from '../../config/navigation'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../utils/cn'

const DEFAULT_USER = {
  name: 'Usuario',
  role: 'Sesión activa',
  avatarUrl: null,
}

function findSectionIdByPath(pathname) {
  const match = NAVIGATION_ITEMS.find((section) =>
    section.children?.some((child) => pathname === child.path),
  )
  return match?.id ?? null
}

function SidebarUserAvatar({ name, avatarUrl }) {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={`Foto de perfil de ${name}`}
        className="h-8 w-8 shrink-0 rounded-full border border-edge-sidebar object-cover"
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-edge-sidebar bg-sidebar-active-subtle text-ink-sidebar-active"
    >
      <User size={16} strokeWidth={1.75} />
    </div>
  )
}

function SidebarThemeButton({ isDark, onToggle }) {
  const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge-sidebar bg-sidebar-hover/50 text-ink-sidebar transition-colors duration-150 hover:bg-sidebar-hover hover:text-ink-sidebar-active"
    >
      {isDark ? (
        <Moon size={17} strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Sun
          size={17}
          strokeWidth={1.75}
          className="fill-sidebar-sun/25 text-sidebar-sun"
          aria-hidden="true"
        />
      )}
    </button>
  )
}

function SidebarSettingsLink({ onNavigate }) {
  return (
    <NavLink
      to={CONFIG_ROUTE.path}
      onClick={onNavigate}
      aria-label={CONFIG_ROUTE.label}
      title={CONFIG_ROUTE.label}
      className={({ isActive }) =>
        cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border transition-colors duration-150',
          isActive
            ? 'border-sidebar-accent/50 bg-sidebar-active text-sidebar-accent'
            : 'border-edge-sidebar bg-sidebar-hover/50 text-ink-sidebar hover:bg-sidebar-hover hover:text-ink-sidebar-active',
        )
      }
    >
      <Settings size={17} strokeWidth={1.75} aria-hidden="true" />
    </NavLink>
  )
}

function SidebarUserMenu({
  collapsedMode,
  user,
  isOpen,
  isProfileActive,
  onToggle,
  onNavigate,
  onLogout,
}) {
  return (
    <div
      data-user-menu-root=""
      className={cn('relative', !collapsedMode && 'min-w-0 flex-1')}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`${user.name} — ${user.role}`}
        title={`${user.name} — ${user.role}`}
        className={cn(
          'border transition-colors duration-150',
          collapsedMode
            ? 'flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)]'
            : 'flex w-full min-w-0 items-center gap-2 rounded-[var(--radius-md)] px-2 py-1.5 text-left',
          isOpen || isProfileActive
            ? 'border-sidebar-accent/50 bg-sidebar-active text-ink-sidebar-active'
            : 'border-edge-sidebar bg-sidebar-hover/50 text-ink-sidebar hover:bg-sidebar-hover hover:text-ink-sidebar-active',
        )}
      >
        <SidebarUserAvatar name={user.name} avatarUrl={user.avatarUrl} />
        {!collapsedMode && (
          <div className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-xs font-semibold">
              {user.name}
            </span>
            <span className="block truncate text-[11px] text-ink-sidebar-muted">
              {user.role}
            </span>
          </div>
        )}
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Opciones de usuario"
          className={cn(
            'z-50 rounded-[var(--radius-lg)] border border-edge bg-surface-elevated p-1.5 shadow-lg',
            collapsedMode
              ? 'absolute bottom-0 left-full ml-2.5 w-56'
              : 'absolute bottom-full left-0 mb-2 w-full min-w-[208px]',
          )}
        >
          <NavLink
            to={PROFILE_ROUTE.path}
            role="menuitem"
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-sm transition-colors duration-150 focus-visible:outline-focus',
                isActive
                  ? 'bg-accent-subtle font-medium text-accent'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
              )
            }
          >
            <User
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Perfil de usuario</span>
          </NavLink>

          <div role="separator" className="my-1 border-t border-edge" />

          <button
            type="button"
            role="menuitem"
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] bg-danger-bg px-2.5 py-2 text-left text-sm font-medium text-red-600 transition-colors duration-150 hover:bg-red-100 hover:text-red-700 focus-visible:outline-focus dark:bg-danger-bg dark:text-danger dark:hover:bg-danger/20"
          >
            <LogOut
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Cerrar sesión</span>
          </button>
        </div>
      )}
    </div>
  )
}

function SidebarFooter({
  collapsedMode,
  user,
  isDark,
  isUserMenuOpen,
  isProfileActive,
  onToggleTheme,
  onToggleUserMenu,
  onNavigate,
  onLogout,
}) {
  return (
    <div
      className={cn(
        'flex shrink-0 border-t border-edge-sidebar',
        collapsedMode
          ? 'flex-col items-center gap-2 px-2 py-3'
          : 'items-center gap-1.5 px-2.5 py-2.5',
      )}
    >
      <SidebarUserMenu
        collapsedMode={collapsedMode}
        user={user}
        isOpen={isUserMenuOpen}
        isProfileActive={isProfileActive}
        onToggle={onToggleUserMenu}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
      <SidebarThemeButton isDark={isDark} onToggle={onToggleTheme} />
      <SidebarSettingsLink onNavigate={onNavigate} />
    </div>
  )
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
              'group flex w-full items-center rounded-[var(--radius-md)] text-left text-sm font-medium transition-colors duration-150',
              isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5',
              isActive
                ? 'bg-sidebar-active text-ink-sidebar-active'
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
          'group flex w-full items-center rounded-[var(--radius-md)] text-left text-sm font-medium transition-colors duration-150',
          isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5',
          isSectionActive || isFlyoutOpen
            ? 'bg-sidebar-active text-ink-sidebar-active'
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
  const activeSectionId = findSectionIdByPath(pathname)
  const isProfileActive = pathname === PROFILE_ROUTE.path

  const [openSections, setOpenSections] = useState(() =>
    activeSectionId ? { [activeSectionId]: true } : {},
  )
  const [flyout, setFlyout] = useState(null)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const flyoutRef = useRef(null)

  const handleToggleSection = useCallback((sectionId) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }))
  }, [])

  const handleOpenFlyout = useCallback((section, triggerElement) => {
    setIsUserMenuOpen(false)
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

  const handleToggleUserMenu = useCallback(() => {
    setFlyout(null)
    setIsUserMenuOpen((prev) => !prev)
  }, [])

  const handleToggleCollapseClick = useCallback(() => {
    setFlyout(null)
    setIsUserMenuOpen(false)
    onToggleCollapse()
  }, [onToggleCollapse])

  const handleNavigate = useCallback(() => {
    setFlyout(null)
    setIsUserMenuOpen(false)
    onCloseMobile()
  }, [onCloseMobile])

  const handleLogoutClick = useCallback(() => {
    setIsUserMenuOpen(false)
    setFlyout(null)
    onCloseMobile()
    onLogout?.()
  }, [onCloseMobile, onLogout])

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

  // Cerrar menú de usuario al hacer clic fuera o presionar Escape
  useEffect(() => {
    if (!isUserMenuOpen) return undefined

    const handlePointerDown = (event) => {
      if (event.target.closest?.('[data-user-menu-root]')) return
      setIsUserMenuOpen(false)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsUserMenuOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isUserMenuOpen])

  // Cerrar drawer móvil con tecla Escape (solo si el menú de usuario está cerrado)
  useEffect(() => {
    if (!isMobileOpen || isUserMenuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCloseMobile()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMobileOpen, isUserMenuOpen, onCloseMobile])

  const renderSidebarContent = (collapsedMode, isDrawer = false) => (
    <div
      data-sidebar=""
      className="flex h-full flex-col bg-sidebar text-ink-sidebar"
    >
      {/* Encabezado de la Sidebar: Título + Botón Colapsar/Expandir */}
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
            onClick={handleToggleCollapseClick}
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

      {/* Pie de Sidebar: Perfil + Modo Claro/Oscuro + Configuración */}
      <SidebarFooter
        collapsedMode={collapsedMode}
        user={user}
        isDark={isDark}
        isUserMenuOpen={isUserMenuOpen}
        isProfileActive={isProfileActive}
        onToggleTheme={toggleTheme}
        onToggleUserMenu={handleToggleUserMenu}
        onNavigate={handleNavigate}
        onLogout={handleLogoutClick}
      />
    </div>
  )

  return (
    <>
      {/* Sidebar fija en escritorio */}
      <aside
        aria-label="Barra lateral de navegación"
        className={cn(
          'hidden h-full shrink-0 border-r border-edge-sidebar transition-[width] duration-200 ease-out lg:block',
          isCollapsed ? 'w-[72px]' : 'w-72',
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
