import { Navigate, useLocation, useNavigate } from 'react-router'
import { Card } from '../../../components/ui/Card'
import { DEFAULT_ROUTE_PATH } from '../../layout/constants/navigation'
import { LoginBrandHeader } from '../components/LoginBrandHeader'
import { LoginForm } from '../components/LoginForm'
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
    <main
      data-login-light=""
      className="flex min-h-dvh flex-col items-center justify-center bg-canvas px-4 py-10 text-ink"
    >
      <div className="w-full max-w-[420px]">
        <Card className="overflow-hidden shadow-sm">
          <div aria-hidden="true" className="h-1.5 w-full bg-brand" />
          <LoginBrandHeader />
          <Card.Content className="px-6 py-6">
            <LoginForm login={login} onLoginSuccess={handleLoginSuccess} />
          </Card.Content>
        </Card>
      </div>
    </main>
  )
}
