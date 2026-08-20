import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import ProtectedRoute from './features/auth/ProtectedRoute';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import CommuterHome from './features/commuter/CommuterHome';
import BusTracker from './features/commuter/BusTracker';
import DriverHome from './features/driver/DriverHome';
import AdminDashboard from './features/admin/AdminDashboard';
import RouteManager from './features/admin/RouteManager';
import StopManager from './features/admin/StopManager';

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
        <Navbar />
        <main style={{ flex: 1, position: 'relative' }}>
          <Routes>
            {/* Public Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Commuter Live Routes (Auth required) */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <CommuterHome />
                </ProtectedRoute>
              }
            />
            <Route
              path="/route/:routeId/track"
              element={
                <ProtectedRoute>
                  <BusTracker />
                </ProtectedRoute>
              }
            />

            {/* Driver Console (PWA) */}
            <Route
              path="/driver"
              element={
                <ProtectedRoute allowedRoles={['driver', 'admin']}>
                  <DriverHome />
                </ProtectedRoute>
              }
            />

            {/* Admin Fleet Console */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/routes"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <RouteManager />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/stops"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <StopManager />
                </ProtectedRoute>
              }
            />

            {/* 404 Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
