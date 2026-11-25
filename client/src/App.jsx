import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './components/layout/AppLayout'
import { ALL_NAV_ROUTES, DEFAULT_ROUTE_PATH } from './config/navigation'
import { AuthProvider } from './features/auth/AuthProvider'
import { LoginPage } from './features/auth/LoginPage'
import { ProtectedRoute } from './features/auth/ProtectedRoute'
import { PageInProgress } from './pages/PageInProgress'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route
                index
                element={<Navigate to={DEFAULT_ROUTE_PATH} replace />}
              />
              {ALL_NAV_ROUTES.map((route) => (
                <Route
                  key={route.id}
                  path={route.path}
                  element={<PageInProgress />}
                />
              ))}
              <Route path="*" element={<PageInProgress />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
