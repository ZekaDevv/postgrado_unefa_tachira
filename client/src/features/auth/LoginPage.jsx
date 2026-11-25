import { useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Label } from '../../components/ui/Label'
import { DEFAULT_ROUTE_PATH } from '../../config/navigation'
import { useAuth } from './useAuth'

function UnefaCrestFallback() {
  return (
    <div
      aria-label="Emblema institucional de la UNEFA"
      className="flex h-16 w-16 items-center justify-center rounded-[var(--radius-xl)] border border-edge bg-brand-subtle/60 text-brand"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-10 w-10"
      >
        <path
          d="M16 3L5 7.5V15.5C5 22.1 9.7 27.6 16 29.5C22.3 27.6 27 22.1 27 15.5V7.5L16 3Z"
          className="fill-brand-subtle stroke-current"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 13.5L16 10.5L21.5 13.5L16 16.5L10.5 13.5Z"
          className="fill-current"
        />
        <path
          d="M12.25 15.5V19.25C12.25 20.35 13.9 21.25 16 21.25C18.1 21.25 19.75 20.35 19.75 19.25V15.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [authError, setAuthError] = useState('')

  const identifierRef = useRef(null)
  const passwordRef = useRef(null)

  if (isAuthenticated) {
    return <Navigate to={DEFAULT_ROUTE_PATH} replace />
  }

  const handleIdentifierChange = (event) => {
    setIdentifier(event.target.value)
    if (fieldErrors.identifier) {
      setFieldErrors((prev) => ({ ...prev, identifier: '' }))
    }
    if (authError) setAuthError('')
  }

  const handlePasswordChange = (event) => {
    setPassword(event.target.value)
    if (fieldErrors.password) {
      setFieldErrors((prev) => ({ ...prev, password: '' }))
    }
    if (authError) setAuthError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (identifier.trim() === '') {
      nextErrors.identifier = 'Ingrese su usuario o correo institucional.'
    }
    if (password === '') {
      nextErrors.password = 'Ingrese su contraseña.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors)
      setAuthError('')
      if (nextErrors.identifier) {
        identifierRef.current?.focus()
      } else if (nextErrors.password) {
        passwordRef.current?.focus()
      }
      return
    }

    const result = login(identifier, password)
    if (!result.ok) {
      setAuthError(
        'Las credenciales ingresadas no son válidas. Verifique sus datos e intente nuevamente.',
      )
      return
    }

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

          <Card.Header className="items-center border-b border-edge/70 px-6 pt-8 pb-6 text-center">
            <div className="flex h-18 w-18 items-center justify-center">
              {logoError ? (
                <UnefaCrestFallback />
              ) : (
                <img
                  src="/logo-unefa.png"
                  alt="Escudo oficial de la UNEFA"
                  onError={() => setLogoError(true)}
                  className="h-16 w-16 object-contain"
                />
              )}
            </div>

            <h1 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink">
              Coordinación de Postgrado
            </h1>
            <p className="mt-1 text-sm font-medium text-ink-secondary">
              UNEFA — Núcleo Táchira
            </p>
          </Card.Header>

          <Card.Content className="px-6 py-6">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg px-3.5 py-2.5 text-sm text-danger"
                >
                  <AlertCircle
                    size={17}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />
                  <span>{authError}</span>
                </div>
              )}

              <div>
                <Label htmlFor="login-identifier" required className="mb-1.5">
                  Usuario o correo institucional
                </Label>
                <Input
                  ref={identifierRef}
                  id="login-identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  autoFocus
                  value={identifier}
                  onChange={handleIdentifierChange}
                  error={Boolean(fieldErrors.identifier)}
                  aria-describedby={
                    fieldErrors.identifier ? 'login-identifier-error' : undefined
                  }
                  placeholder="Ej. usuario o correo@unefa.edu.ve"
                />
                {fieldErrors.identifier && (
                  <p
                    id="login-identifier-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
                  >
                    <AlertCircle
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span>{fieldErrors.identifier}</span>
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="login-password" required className="mb-1.5">
                  Contraseña
                </Label>
                <div className="relative">
                  <Input
                    ref={passwordRef}
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={handlePasswordChange}
                    error={Boolean(fieldErrors.password)}
                    aria-describedby={
                      fieldErrors.password ? 'login-password-error' : undefined
                    }
                    placeholder="Ingrese su contraseña"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? 'Ocultar contraseña'
                        : 'Mostrar contraseña'
                    }
                    aria-pressed={showPassword}
                    title={
                      showPassword
                        ? 'Ocultar contraseña'
                        : 'Mostrar contraseña'
                    }
                    className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-[var(--radius-md)] text-ink-muted transition-colors duration-150 hover:text-ink"
                  >
                    {showPassword ? (
                      <EyeOff size={17} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye size={17} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p
                    id="login-password-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
                  >
                    <AlertCircle
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span>{fieldErrors.password}</span>
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="mt-2 w-full active:bg-sidebar-active"
              >
                Iniciar sesión
              </Button>
            </form>
          </Card.Content>
        </Card>
      </div>
    </main>
  )
}
