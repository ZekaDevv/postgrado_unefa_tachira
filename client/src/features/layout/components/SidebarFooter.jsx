import { NavLink } from 'react-router'
import { LogOut, Moon, Settings, Sun, User } from 'lucide-react'
import { cn } from '../../../utils/cn'
import { CONFIG_ROUTE, PROFILE_ROUTE } from '../constants/navigation'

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
            className="flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] bg-danger-bg px-2.5 py-2 text-left text-sm font-medium text-danger transition-colors duration-150 hover:bg-danger/15 focus-visible:outline-focus"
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

export function SidebarFooter({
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
