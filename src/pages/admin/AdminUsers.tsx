import React, { useState } from 'react';
import Layout from '../../components/Layout';

const AdminUsers = () => {
  const [users] = useState([
    { id: 1, name: 'Juan Pérez', role: 'revisor tecnico', email: 'juan@example.com', status: 'activo' },
    { id: 2, name: 'María García', role: 'agrimensor', email: 'maria@example.com', status: 'activo' },
    { id: 3, name: 'Carlos Rodríguez', role: 'tasador', email: 'carlos@example.com', status: 'inactivo' },
  ]);

  const getRoleBadgeColor = (role: string) => {
    const colors: { [key: string]: string } = {
      'administrador': 'bg-danger',
      'revisor tecnico': 'bg-success',
      'agrimensor': 'bg-primary',
      'tasador': 'bg-info',
      'consultor': 'bg-secondary'
    };
    return colors[role] || 'bg-secondary';
  };

  const getStatusBadgeColor = (status: string) => {
    return status === 'activo' ? 'bg-success' : 'bg-danger';
  };

  return (
    <Layout>
      <div className="admin-users-page">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="page-title">👥 Gestión de Usuarios</h1>
            <p className="page-subtitle">Administra usuarios y permisos del sistema</p>
          </div>
          <button className="btn btn-primary">
            <span className="me-2">➕</span>
            Nuevo Usuario
          </button>
        </div>

        <div className="stats-cards row g-4 mb-4">
          <div className="col-md-3">
            <div className="card stat-card">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="stat-icon bg-primary">
                    👥
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">24</h3>
                    <p className="stat-label">Total Usuarios</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card stat-card">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="stat-icon bg-success">
                    ✅
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">20</h3>
                    <p className="stat-label">Activos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card stat-card">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="stat-icon bg-warning">
                    ⏳
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">3</h3>
                    <p className="stat-label">Pendientes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card stat-card">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="stat-icon bg-danger">
                    🚫
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">1</h3>
                    <p className="stat-label">Inactivos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Lista de Usuarios</h5>
            <div className="d-flex gap-2">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Buscar usuario..."
                style={{ width: '200px' }}
              />
              <select className="form-select form-select-sm" style={{ width: '150px' }}>
                <option value="">Todos los roles</option>
                <option value="administrador">Administrador</option>
                <option value="revisor tecnico">Revisor Técnico</option>
                <option value="agrimensor">Agrimensor</option>
                <option value="tasador">Tasador</option>
                <option value="consultor">Consultor</option>
              </select>
            </div>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Usuario</th>
                    <th>Rol</th>
                    <th>Email</th>
                    <th>Estado</th>
                    <th>Última Actividad</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="user-avatar-sm me-3">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <div className="fw-semibold">{user.name}</div>
                            <small className="text-muted">ID: {user.id}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${getRoleBadgeColor(user.role)}`}>
                          {user.role === 'revisor tecnico' ? 'Revisor Técnico' :
                           user.role === 'agrimensor' ? 'Agrimensor' :
                           user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        </span>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeColor(user.status)}`}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>
                      <td>Hace 2 horas</td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <button className="btn btn-outline-primary btn-sm">
                            ✏️ Editar
                          </button>
                          <button className="btn btn-outline-secondary btn-sm">
                            👁️ Ver
                          </button>
                          <button className="btn btn-outline-danger btn-sm">
                            🚫 Suspender
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminUsers;