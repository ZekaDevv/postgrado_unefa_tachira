import { useRef, useState } from 'react'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { FieldError } from '../../../components/ui/FieldError'
import { Input } from '../../../components/ui/Input'
import { Label } from '../../../components/ui/Label'

export function LoginForm({ onLoginSuccess, login }) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [authError, setAuthError] = useState('')

  const identifierRef = useRef(null)
  const passwordRef = useRef(null)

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

    onLoginSuccess?.()
  }

  return (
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
        <FieldError
          id="login-identifier-error"
          message={fieldErrors.identifier}
          className="mt-1.5"
        />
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
              showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
            }
            aria-pressed={showPassword}
            title={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-[var(--radius-md)] text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            {showPassword ? (
              <EyeOff size={17} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Eye size={17} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
        <FieldError
          id="login-password-error"
          message={fieldErrors.password}
          className="mt-1.5"
        />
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
  )
}
