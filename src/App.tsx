import React from 'react';
import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Páginas de Administrador
import AdminUsers from './pages/admin/AdminUsers';

// Páginas de Revisor Técnico
import RevisorExpedientes from './pages/revisor/RevisorExpedientes';

// Páginas de Agrimensor
import AgrimensorTasaciones from './pages/agrimensor/AgrimensorTasaciones';

// Páginas de Tasador
import TasadorValoraciones from './pages/tasador/TasadorValoraciones';

// Páginas de Consultor
import ConsultorBusqueda from './pages/consultor/ConsultorBusqueda';

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          {/* Rutas protegidas con Layout */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Rutas de Administrador */}
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute>
                <AdminUsers />
              </ProtectedRoute>
            }
          />

          {/* Rutas de Revisor Técnico */}
          <Route
            path="/revisor/expedientes"
            element={
              <ProtectedRoute>
                <RevisorExpedientes />
              </ProtectedRoute>
            }
          />

          {/* Rutas de Agrimensor */}
          <Route
            path="/agrimensor/tasaciones"
            element={
              <ProtectedRoute>
                <AgrimensorTasaciones />
              </ProtectedRoute>
            }
          />

          {/* Rutas de Tasador */}
          <Route
            path="/tasador/valoraciones"
            element={
              <ProtectedRoute>
                <TasadorValoraciones />
              </ProtectedRoute>
            }
          />

          {/* Rutas de Consultor */}
          <Route
            path="/consultor/busqueda"
            element={
              <ProtectedRoute>
                <ConsultorBusqueda />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
