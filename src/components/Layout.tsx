import React, { useState, useContext } from 'react';
import { AuthContext, AuthContextType } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { userRole, userName, logout } = useContext(AuthContext) as AuthContextType;
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleMenuItems = () => {
    const baseItems = [
      {
        path: '/dashboard',
        icon: '📊',
        label: 'Dashboard',
        roles: ['administrador', 'revisor tecnico', 'agrimensor', 'tasador', 'consultor']
      }
    ];

    const roleSpecificItems = {
      administrador: [
        {
          path: '/admin/users',
          icon: '👥',
          label: 'Gestión de Usuarios',
          roles: ['administrador']
        },
        {
          path: '/admin/reports',
          icon: '📈',
          label: 'Reportes',
          roles: ['administrador']
        },
        {
          path: '/admin/settings',
          icon: '⚙️',
          label: 'Configuración',
          roles: ['administrador']
        }
      ],
      'revisor tecnico': [
        {
          path: '/revisor/expedientes',
          icon: '📁',
          label: 'Expedientes',
          roles: ['revisor tecnico']
        },
        {
          path: '/revisor/validaciones',
          icon: '✅',
          label: 'Validaciones',
          roles: ['revisor tecnico']
        },
        {
          path: '/revisor/historial',
          icon: '📋',
          label: 'Historial',
          roles: ['revisor tecnico']
        }
      ],
      agrimensor: [
        {
          path: '/agrimensor/tasaciones',
          icon: '🏗️',
          label: 'Tasaciones',
          roles: ['agrimensor']
        },
        {
          path: '/agrimensor/mensuras',
          icon: '📐',
          label: 'Mensuras',
          roles: ['agrimensor']
        },
        {
          path: '/agrimensor/clientes',
          icon: '👤',
          label: 'Clientes',
          roles: ['agrimensor']
        }
      ],
      tasador: [
        {
          path: '/tasador/valoraciones',
          icon: '💰',
          label: 'Valoraciones',
          roles: ['tasador']
        },
        {
          path: '/tasador/propiedades',
          icon: '🏠',
          label: 'Propiedades',
          roles: ['tasador']
        },
        {
          path: '/tasador/reportes',
          icon: '📊',
          label: 'Reportes',
          roles: ['tasador']
        }
      ],
      consultor: [
        {
          path: '/consultor/busqueda',
          icon: '🔍',
          label: 'Búsqueda',
          roles: ['consultor']
        },
        {
          path: '/consultor/consultas',
          icon: '📋',
          label: 'Consultas',
          roles: ['consultor']
        }
      ]
    };

    const userItems = roleSpecificItems[userRole as keyof typeof roleSpecificItems] || [];
    return [...baseItems, ...userItems];
  };

  const menuItems = getRoleMenuItems();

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

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <nav className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${sidebarMobileOpen ? 'show' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span className="logo-icon">⛳</span>
            {!sidebarCollapsed && <span className="logo-text">EvaluoTrack</span>}
          </div>
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">
            <span>{userName?.charAt(0).toUpperCase()}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="user-info">
              <div className="user-name">{userName}</div>
              <div className="user-role">{getRoleDisplayName(userRole || '')}</div>
            </div>
          )}
        </div>

        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.path} className="menu-item">
              <Link
                to={item.path}
                className={`menu-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                <span className="menu-icon">{item.icon}</span>
                {!sidebarCollapsed && <span className="menu-label">{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <span className="menu-icon">🚪</span>
            {!sidebarCollapsed && <span className="menu-label">Cerrar Sesión</span>}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Mobile menu button */}
        <button
          className="mobile-menu-btn d-md-none"
          onClick={() => setSidebarMobileOpen(!sidebarMobileOpen)}
        >
          ☰
        </button>

        {/* Mobile overlay */}
        {sidebarMobileOpen && (
          <div
            className="sidebar-overlay d-md-none"
            onClick={() => setSidebarMobileOpen(false)}
          />
        )}

        <div className="content-wrapper">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;