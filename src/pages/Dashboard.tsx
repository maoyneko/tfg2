import React, { useEffect, useState, useContext } from 'react';
import { AuthContext, AuthContextType } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const Dashboard = () => {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const { logout } = useContext(AuthContext) as AuthContextType;
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    const name = localStorage.getItem('userName');
    if (role) {
      setUserRole(role);
    }
    if (name) {
      setUserName(name);
    }
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleDisplayName = (role: string) => {
    const roleNames: { [key: string]: string } = {
      'administrador': 'Administrador',
      'revisor tecnico': 'Revisor Técnico',
      'agrimensor': 'Agrimensor',
      'tasador': 'Tasador',
      'consultor': 'Consultor'
    };
    return roleNames[role] || role;
  };

  const getRoleStats = (role: string) => {
    const stats: { [key: string]: any[] } = {
      'administrador': [
        { icon: '👥', value: '24', label: 'Usuarios Activos', color: 'primary' },
        { icon: '📊', value: '156', label: 'Expedientes Totales', color: 'success' },
        { icon: '⚙️', value: '5', label: 'Configuraciones', color: 'info' },
        { icon: '📈', value: '98%', label: 'Sistema Operativo', color: 'warning' }
      ],
      'revisor tecnico': [
        { icon: '📁', value: '12', label: 'Pendientes Revisión', color: 'warning' },
        { icon: '✅', value: '28', label: 'Aprobados Hoy', color: 'success' },
        { icon: '🔄', value: '5', label: 'En Revisión', color: 'info' },
        { icon: '📋', value: '89%', label: 'Tasa Aprobación', color: 'primary' }
      ],
      'agrimensor': [
        { icon: '🏗️', value: '8', label: 'Tasaciones Activas', color: 'info' },
        { icon: '✅', value: '15', label: 'Completadas', color: 'success' },
        { icon: '⏰', value: '3', label: 'Próximas Fechas', color: 'warning' },
        { icon: '⭐', value: '4.8', label: 'Satisfacción', color: 'primary' }
      ],
      'tasador': [
        { icon: '💰', value: '6', label: 'Valoraciones Activas', color: 'info' },
        { icon: '✅', value: '23', label: 'Completadas', color: 'success' },
        { icon: '📅', value: '4', label: 'Inspecciones Pendientes', color: 'warning' },
        { icon: '📈', value: 'RD$45M', label: 'Valor Total', color: 'primary' }
      ],
      'consultor': [
        { icon: '🔍', value: '156', label: 'Expedientes Disponibles', color: 'primary' },
        { icon: '📄', value: '34', label: 'Consultas Hoy', color: 'info' },
        { icon: '📊', value: '12', label: 'Reportes Generados', color: 'success' },
        { icon: '⭐', value: '4.9', label: 'Calidad Información', color: 'warning' }
      ]
    };
    return stats[role] || [];
  };

  const getQuickActions = (role: string) => {
    const actions: { [key: string]: { icon: string, label: string, path: string, color: string }[] } = {
      'administrador': [
        { icon: '👥', label: 'Gestionar Usuarios', path: '/admin/users', color: 'primary' },
        { icon: '📊', label: 'Ver Reportes', path: '/admin/reports', color: 'success' },
        { icon: '⚙️', label: 'Configuración', path: '/admin/settings', color: 'info' }
      ],
      'revisor tecnico': [
        { icon: '📁', label: 'Revisar Expedientes', path: '/revisor/expedientes', color: 'primary' },
        { icon: '✅', label: 'Validaciones', path: '/revisor/validaciones', color: 'success' },
        { icon: '📋', label: 'Historial', path: '/revisor/historial', color: 'info' }
      ],
      'agrimensor': [
        { icon: '🏗️', label: 'Tasaciones', path: '/agrimensor/tasaciones', color: 'primary' },
        { icon: '📐', label: 'Mensuras', path: '/agrimensor/mensuras', color: 'success' },
        { icon: '👤', label: 'Clientes', path: '/agrimensor/clientes', color: 'info' }
      ],
      'tasador': [
        { icon: '💰', label: 'Valoraciones', path: '/tasador/valoraciones', color: 'primary' },
        { icon: '🏠', label: 'Propiedades', path: '/tasador/propiedades', color: 'success' },
        { icon: '📊', label: 'Reportes', path: '/tasador/reportes', color: 'info' }
      ],
      'consultor': [
        { icon: '🔍', label: 'Buscar Expedientes', path: '/consultor/busqueda', color: 'primary' },
        { icon: '📋', label: 'Mis Consultas', path: '/consultor/consultas', color: 'success' }
      ]
    };
    return actions[role] || [];
  };

  const stats = getRoleStats(userRole || '');
  const quickActions = getQuickActions(userRole || '');

  return (
    <Layout>
      <div className="dashboard-page">
        {/* Header de bienvenida */}
        <div className="welcome-header mb-4">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h1 className="page-title">🏠 Dashboard</h1>
              <p className="page-subtitle">
                ¡Bienvenido de vuelta, <span className="fw-semibold text-primary">{userName}</span>!
                <br />
                Rol: <span className="badge bg-primary">{getRoleDisplayName(userRole || '')}</span>
              </p>
            </div>
            <div className="text-end">
              <small className="text-muted">Último acceso: Hoy</small>
            </div>
          </div>
        </div>

        {/* Cards de estadísticas */}
        <div className="stats-cards row g-4 mb-4">
          {stats.map((stat, index) => (
            <div key={index} className="col-md-3">
              <div className="card stat-card h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className={`stat-icon bg-${stat.color}`}>
                      {stat.icon}
                    </div>
                    <div className="ms-3">
                      <h3 className="stat-number">{stat.value}</h3>
                      <p className="stat-label">{stat.label}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Acciones rápidas y contenido específico por rol */}
        <div className="row g-4">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">🚀 Acciones Rápidas</h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  {quickActions.map((action, index) => (
                    <div key={index} className="col-md-4">
                      <button
                        className={`btn btn-outline-${action.color} w-100 d-flex align-items-center justify-content-center p-3`}
                        onClick={() => navigate(action.path)}
                      >
                        <span className="fs-4 me-2">{action.icon}</span>
                        <span className="fw-semibold">{action.label}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actividad reciente */}
            <div className="card mt-4">
              <div className="card-header">
                <h5 className="mb-0">📅 Actividad Reciente</h5>
              </div>
              <div className="card-body">
                <div className="timeline">
                  <div className="timeline-item">
                    <div className="timeline-marker bg-success"></div>
                    <div className="timeline-content">
                      <div className="fw-semibold">Inicio de sesión exitoso</div>
                      <small className="text-muted">Sistema • Hace 5 minutos</small>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-marker bg-info"></div>
                    <div className="timeline-content">
                      <div className="fw-semibold">Dashboard cargado</div>
                      <small className="text-muted">Aplicación • Hace 5 minutos</small>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-marker bg-primary"></div>
                    <div className="timeline-content">
                      <div className="fw-semibold">Perfil actualizado</div>
                      <small className="text-muted">Usuario • Hace 2 días</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            {/* Información del sistema */}
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">ℹ️ Información del Sistema</h6>
              </div>
              <div className="card-body">
                <div className="system-info">
                  <div className="info-item">
                    <span className="label">Versión:</span>
                    <span className="value">EvaluoTrack v1.0</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Última actualización:</span>
                    <span className="value">Hoy, 10:30 AM</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Estado del sistema:</span>
                    <span className="value text-success">● Operativo</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notificaciones */}
            <div className="card mt-4">
              <div className="card-header">
                <h6 className="mb-0">🔔 Notificaciones</h6>
              </div>
              <div className="card-body">
                <div className="notification-item">
                  <div className="notification-icon bg-warning">⏰</div>
                  <div className="notification-content">
                    <div className="fw-semibold">Recordatorio</div>
                    <small className="text-muted">3 expedientes requieren atención</small>
                  </div>
                </div>
                <div className="notification-item">
                  <div className="notification-icon bg-info">📧</div>
                  <div className="notification-content">
                    <div className="fw-semibold">Mensaje nuevo</div>
                    <small className="text-muted">De: Sistema de soporte</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
