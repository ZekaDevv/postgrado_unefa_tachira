import { Menu, Moon, Sun, User } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../utils/cn'

const DEFAULT_USER = {
  name: 'Dr. Carlos Méndez',
  role: 'Coordinación de Postgrado',
  avatarUrl: null,
}

function UserAvatar({ name, avatarUrl }) {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={`Foto de perfil de ${name}`}
        className="h-9 w-9 shrink-0 rounded-full border border-edge object-cover"
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-edge-strong bg-brand-subtle text-brand"
    >
      <User size={18} strokeWidth={1.75} />
    </div>
  )
}

export function Navbar({ onOpenMobileMenu, user = DEFAULT_USER }) {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-edge bg-surface px-4 sm:px-6">
      {/* Izquierda: Trigger móvil */}
      <div className="flex min-w-0 items-center">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Abrir menú lateral"
          className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink lg:hidden"
        >
          <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Derecha: Botón Dark Mode + Espacio de usuario (foto y nombre) */}
      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          aria-pressed={isDark}
          title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          className={cn(
            'flex h-9.5 w-9.5 items-center justify-center rounded-[var(--radius-md)] border shadow-xs transition-colors duration-150',
            isDark
              ? 'border-edge bg-surface text-ink-secondary hover:border-edge-strong hover:bg-surface-subtle hover:text-ink'
              : 'border-edge bg-surface text-amber-500 hover:border-amber-300 hover:bg-amber-50/60 hover:text-amber-600',
          )}
        >
          {isDark ? (
            <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Sun
              size={18}
              strokeWidth={1.75}
              className="fill-amber-400/25 text-amber-500"
              aria-hidden="true"
            />
          )}
        </button>

        <div
          aria-label="Perfil de usuario"
          className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 py-1 pr-3 pl-1.5"
        >
          <UserAvatar name={user.name} avatarUrl={user.avatarUrl} />
          <div className="hidden flex-col text-left leading-tight sm:flex">
            <span className="max-w-[180px] truncate text-sm font-medium text-ink">
              {user.name}
            </span>
            <span className="max-w-[180px] truncate text-[11px] text-ink-muted">
              {user.role}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
