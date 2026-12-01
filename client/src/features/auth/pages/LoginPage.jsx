import { Navigate, useLocation, useNavigate } from 'react-router'
import unefaFondo from '../../../assets/unefa_fondo.jpg'
import { Card } from '../../../components/ui/Card'
import { DEFAULT_ROUTE_PATH } from '../../layout/constants/navigation'
import { LoginBrandHeader } from '../components/LoginBrandHeader'
import { LoginForm } from '../components/LoginForm'
import { LoginTopBar } from '../components/LoginTopBar'
import { useAuth } from '../hooks/useAuth'

export function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  if (isAuthenticated) {
    return <Navigate to={DEFAULT_ROUTE_PATH} replace />
  }

  const handleLoginSuccess = () => {
    const fromPath = location.state?.from?.pathname
    const destination =
      fromPath && fromPath !== '/login' ? fromPath : DEFAULT_ROUTE_PATH
    navigate(destination, { replace: true })
  }

  return (
    <div
      data-login-light=""
      className="relative flex min-h-dvh flex-col overflow-hidden bg-ink text-ink"
    >
      {/* Imagen institucional de fondo con degradado oscuro que mantiene visibilidad */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 select-none"
      >
        <img
          src={unefaFondo}
          alt=""
          className="h-full w-full scale-[1.02] object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/40 to-ink/75 backdrop-blur-[1px]" />
      </div>

      <LoginTopBar />

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-[440px]">
          <Card className="overflow-hidden rounded-[var(--radius-xl)] border-on-brand/15 bg-surface shadow-lg">
            <LoginBrandHeader />
            <div aria-hidden="true" className="h-1 w-full bg-accent" />
            <Card.Content className="px-6 py-7 sm:px-8">
              <LoginForm login={login} onLoginSuccess={handleLoginSuccess} />
            </Card.Content>
          </Card>
        </div>
      </main>

      <footer className="relative z-10 border-t border-on-brand/10 bg-ink/70 px-4 py-3.5 text-center backdrop-blur-sm">
        <p className="mx-auto max-w-3xl text-[11px] leading-relaxed text-on-brand/80 sm:text-xs">
          © 2026{' '}
          <span className="font-semibold text-on-brand">
            Universidad Nacional Experimental Politécnica de la Fuerza Armada
            Nacional Bolivariana (UNEFA)
          </span>{' '}
          — Núcleo Táchira. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  )
}
