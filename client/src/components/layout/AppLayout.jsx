import { useCallback, useState } from 'react'
import { Outlet, useNavigate } from 'react-router'
import { formatUserRole, getUserFullName } from '../../features/auth/authContext'
import { useAuth } from '../../features/auth/useAuth'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

export function AppLayout({ user }) {
  const { user: authUser, logout } = useAuth()
  const navigate = useNavigate()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const currentUser =
    user ??
    (authUser
      ? {
          name: getUserFullName(authUser),
          role: formatUserRole(authUser.rol),
          avatarUrl: null,
        }
      : undefined)

  const handleToggleCollapse = useCallback(() => {
    setIsCollapsed((prev) => !prev)
  }, [])

  const handleOpenMobile = useCallback(() => {
    setIsMobileOpen(true)
  }, [])

  const handleCloseMobile = useCallback(() => {
    setIsMobileOpen(false)
  }, [])

  const handleLogout = useCallback(() => {
    logout()
    navigate('/login', { replace: true })
  }, [logout, navigate])

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-canvas text-ink">
      <Sidebar
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        onToggleCollapse={handleToggleCollapse}
        onCloseMobile={handleCloseMobile}
        user={currentUser}
        onLogout={handleLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Navbar onOpenMobileMenu={handleOpenMobile} />

        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
