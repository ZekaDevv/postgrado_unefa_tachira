import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './components/layout/AppLayout'
import {
  ALL_NAV_ROUTES,
  DEFAULT_ROUTE_PATH,
  PARTICIPANTES_PATHS,
  PERSONAL_ACADEMICO_PATHS,
} from './config/navigation'
import { AuthProvider } from './features/auth/AuthProvider'
import { LoginPage } from './features/auth/LoginPage'
import { ProtectedRoute } from './features/auth/ProtectedRoute'
import { AdmisionIngresoPage } from './features/participantes/AdmisionIngresoPage'
import { MovimientosEgresoPage } from './features/participantes/MovimientosEgresoPage'
import { TrayectoriaAcademicaPage } from './features/participantes/TrayectoriaAcademicaPage'
import { AsignacionesCargaPage } from './features/personal-academico/AsignacionesCargaPage'
import { ComitesAcademicosPage } from './features/personal-academico/ComitesAcademicosPage'
import { DirectorioPage } from './features/personal-academico/DirectorioPage'
import { PageInProgress } from './pages/PageInProgress'

const ROUTE_ELEMENTS = {
  [PARTICIPANTES_PATHS.admisionIngreso]: <AdmisionIngresoPage />,
  [PARTICIPANTES_PATHS.trayectoriaAcademica]: <TrayectoriaAcademicaPage />,
  [PARTICIPANTES_PATHS.movimientosEgreso]: <MovimientosEgresoPage />,
  [PERSONAL_ACADEMICO_PATHS.directorio]: <DirectorioPage />,
  [PERSONAL_ACADEMICO_PATHS.asignacionesCarga]: <AsignacionesCargaPage />,
  [PERSONAL_ACADEMICO_PATHS.comitesAcademicos]: <ComitesAcademicosPage />,
}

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
              <Route
                path={PARTICIPANTES_PATHS.base}
                element={
                  <Navigate to={PARTICIPANTES_PATHS.admisionIngreso} replace />
                }
              />
              <Route
                path={PERSONAL_ACADEMICO_PATHS.base}
                element={
                  <Navigate
                    to={PERSONAL_ACADEMICO_PATHS.directorio}
                    replace
                  />
                }
              />
              {ALL_NAV_ROUTES.map((route) => (
                <Route
                  key={route.id}
                  path={route.path}
                  element={ROUTE_ELEMENTS[route.path] ?? <PageInProgress />}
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
