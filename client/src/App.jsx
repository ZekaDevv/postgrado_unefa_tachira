import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './components/layout/AppLayout'
import { ALL_NAV_ROUTES } from './config/navigation'
import { PageInProgress } from './pages/PageInProgress'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard/resumen" replace />} />
          {ALL_NAV_ROUTES.map((route) => (
            <Route
              key={route.id}
              path={route.path}
              element={<PageInProgress />}
            />
          ))}
          <Route path="*" element={<PageInProgress />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
