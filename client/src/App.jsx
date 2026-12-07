import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { ProtectedRoute } from './features/auth/components/ProtectedRoute'
import { AuthProvider } from './features/auth/context/AuthProvider'
import { LoginPage } from './features/auth/pages/LoginPage'
import { AppLayout } from './features/layout/components/AppLayout'
import {
  ADMINISTRACION_PATHS,
  ALL_NAV_ROUTES,
  DEFAULT_ROUTE_PATH,
  INVESTIGACION_PATHS,
  PANEL_CONTROL_PATHS,
  PARTICIPANTES_PATHS,
  PERSONAL_ACADEMICO_PATHS,
  PROGRAMACION_PATHS,
  PLANIFICACION_PATHS,
} from './features/layout/constants/navigation'
import { InicioPage } from './features/inicio/pages/InicioPage'
import { DefensasVeredictosPage } from './features/investigacion/pages/DefensasVeredictosPage'
import { EntrevistasRevisionesPage } from './features/investigacion/pages/EntrevistasRevisionesPage'
import { ProyectosLineasPage } from './features/investigacion/pages/ProyectosLineasPage'
import { PageInProgress } from './features/layout/pages/PageInProgress'
import { AuditoriaRespaldosPage } from './features/administracion/pages/AuditoriaRespaldosPage'
import { ProgramasCatalogosPage } from './features/administracion/pages/ProgramasCatalogosPage'
import { UsuariosPermisosPage } from './features/administracion/pages/UsuariosPermisosPage'
import { AlertasConsultasPage } from './features/panel-control/pages/AlertasConsultasPage'
import { ResumenEjecutivoPage } from './features/panel-control/pages/ResumenEjecutivoPage'
import { AdmisionIngresoPage } from './features/participantes/pages/AdmisionIngresoPage'
import { MovimientosEgresoPage } from './features/participantes/pages/MovimientosEgresoPage'
import { TrayectoriaAcademicaPage } from './features/participantes/pages/TrayectoriaAcademicaPage'
import { AsignacionesCargaPage } from './features/personal-academico/pages/AsignacionesCargaPage'
import { ComitesAcademicosPage } from './features/personal-academico/pages/ComitesAcademicosPage'
import { DirectorioPage } from './features/personal-academico/pages/DirectorioPage'
import { PeriodosOfertaPage } from './features/programacion/pages/PeriodosOfertaPage'
import { CalendarioMaestroPage } from './features/planificacion/pages/CalendarioMaestroPage'
import { CompromisosAcuerdosPage } from './features/planificacion/pages/CompromisosAcuerdosPage'

const ROUTE_ELEMENTS = {
  [DEFAULT_ROUTE_PATH]: <InicioPage />,
  [PANEL_CONTROL_PATHS.resumenEjecutivo]: <ResumenEjecutivoPage />,
  [PANEL_CONTROL_PATHS.alertasConsultas]: <AlertasConsultasPage />,
  [INVESTIGACION_PATHS.proyectosLineas]: <ProyectosLineasPage />,
  [INVESTIGACION_PATHS.entrevistasRevisiones]: <EntrevistasRevisionesPage />,
  [INVESTIGACION_PATHS.defensasVeredictos]: <DefensasVeredictosPage />,
  [PARTICIPANTES_PATHS.admisionIngreso]: <AdmisionIngresoPage />,
  [PARTICIPANTES_PATHS.trayectoriaAcademica]: <TrayectoriaAcademicaPage />,
  [PARTICIPANTES_PATHS.movimientosEgreso]: <MovimientosEgresoPage />,
  [PERSONAL_ACADEMICO_PATHS.directorio]: <DirectorioPage />,
  [PERSONAL_ACADEMICO_PATHS.asignacionesCarga]: <AsignacionesCargaPage />,
  [PERSONAL_ACADEMICO_PATHS.comitesAcademicos]: <ComitesAcademicosPage />,
  [PROGRAMACION_PATHS.periodosOferta]: <PeriodosOfertaPage />,
  [ADMINISTRACION_PATHS.programasCatalogos]: <ProgramasCatalogosPage />,
  [ADMINISTRACION_PATHS.usuariosPermisos]: <UsuariosPermisosPage />,
  [ADMINISTRACION_PATHS.auditoriaRespaldos]: <AuditoriaRespaldosPage />,
  [PLANIFICACION_PATHS.calendarioMaestro]: <CalendarioMaestroPage />,
  [PLANIFICACION_PATHS.compromisosAcuerdos]: <CompromisosAcuerdosPage />,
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
                path={PANEL_CONTROL_PATHS.base}
                element={
                  <Navigate
                    to={PANEL_CONTROL_PATHS.resumenEjecutivo}
                    replace
                  />
                }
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
              <Route
                path={INVESTIGACION_PATHS.base}
                element={
                  <Navigate
                    to={INVESTIGACION_PATHS.proyectosLineas}
                    replace
                  />
                }
              />
              <Route
                path={PROGRAMACION_PATHS.base}
                element={
                  <Navigate to={PROGRAMACION_PATHS.periodosOferta} replace />
                }
              />
              <Route
                path={ADMINISTRACION_PATHS.base}
                element={
                  <Navigate
                    to={ADMINISTRACION_PATHS.programasCatalogos}
                    replace
                  />
                }
              />
              <Route
                path={PLANIFICACION_PATHS.base}
                element={
                  <Navigate
                    to={PLANIFICACION_PATHS.calendarioMaestro}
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
