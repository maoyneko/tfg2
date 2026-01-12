import React, { useState } from 'react';
import Layout from '../../components/Layout';

const RevisorExpedientes = () => {
  const [expedientes] = useState([
    {
      id: 'EXP-2024-001',
      titulo: 'Tasación Residencial - Calle Principal 123',
      propietario: 'Ana López',
      tasador: 'Carlos Rodríguez',
      fechaIngreso: '2024-01-15',
      estado: 'pendiente_revision',
      prioridad: 'alta'
    },
    {
      id: 'EXP-2024-002',
      titulo: 'Mensura Terreno Industrial',
      propietario: 'Empresa XYZ S.A.',
      tasador: 'María García',
      fechaIngreso: '2024-01-10',
      estado: 'en_revision',
      prioridad: 'media'
    },
    {
      id: 'EXP-2024-003',
      titulo: 'Tasación Apartamento Centro',
      propietario: 'José Martínez',
      tasador: 'Luis Fernández',
      fechaIngreso: '2024-01-08',
      estado: 'aprobado',
      prioridad: 'baja'
    },
  ]);

  const getEstadoBadge = (estado: string) => {
    const estados: { [key: string]: { label: string, color: string } } = {
      'pendiente_revision': { label: 'Pendiente Revisión', color: 'bg-warning' },
      'en_revision': { label: 'En Revisión', color: 'bg-info' },
      'aprobado': { label: 'Aprobado', color: 'bg-success' },
      'rechazado': { label: 'Rechazado', color: 'bg-danger' },
      'requiere_correcciones': { label: 'Requiere Correcciones', color: 'bg-secondary' }
    };
    return estados[estado] || { label: estado, color: 'bg-secondary' };
  };

  const getPrioridadBadge = (prioridad: string) => {
    const prioridades: { [key: string]: string } = {
      'alta': 'bg-danger',
      'media': 'bg-warning',
      'baja': 'bg-success'
    };
    return prioridades[prioridad] || 'bg-secondary';
  };

  return (
    <Layout>
      <div className="revisor-expedientes-page">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="page-title">📁 Expedientes DGCN</h1>
            <p className="page-subtitle">Gestión y validación de expedientes técnicos</p>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary">
              <span className="me-2">📊</span>
              Reportes
            </button>
            <button className="btn btn-primary">
              <span className="me-2">📥</span>
              Nuevo Expediente
            </button>
          </div>
        </div>

        <div className="stats-cards row g-4 mb-4">
          <div className="col-md-3">
            <div className="card stat-card">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="stat-icon bg-warning">
                    ⏳
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">12</h3>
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
                  <div className="stat-icon bg-info">
                    🔄
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">5</h3>
                    <p className="stat-label">En Revisión</p>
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
                    <h3 className="stat-number">28</h3>
                    <p className="stat-label">Aprobados</p>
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
                    ❌
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">2</h3>
                    <p className="stat-label">Rechazados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Expedientes Recientes</h5>
            <div className="d-flex gap-2">
              <select className="form-select form-select-sm" style={{ width: '150px' }}>
                <option value="">Todos los estados</option>
                <option value="pendiente_revision">Pendiente Revisión</option>
                <option value="en_revision">En Revisión</option>
                <option value="aprobado">Aprobado</option>
                <option value="rechazado">Rechazado</option>
              </select>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Buscar expediente..."
                style={{ width: '200px' }}
              />
            </div>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID Expediente</th>
                    <th>Título</th>
                    <th>Propietario</th>
                    <th>Tasador</th>
                    <th>Fecha Ingreso</th>
                    <th>Prioridad</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {expedientes.map((exp) => {
                    const estadoInfo = getEstadoBadge(exp.estado);
                    return (
                      <tr key={exp.id}>
                        <td>
                          <span className="fw-semibold text-primary">{exp.id}</span>
                        </td>
                        <td>
                          <div className="fw-semibold">{exp.titulo}</div>
                        </td>
                        <td>{exp.propietario}</td>
                        <td>{exp.tasador}</td>
                        <td>{exp.fechaIngreso}</td>
                        <td>
                          <span className={`badge ${getPrioridadBadge(exp.prioridad)}`}>
                            {exp.prioridad.charAt(0).toUpperCase() + exp.prioridad.slice(1)}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${estadoInfo.color}`}>
                            {estadoInfo.label}
                          </span>
                        </td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button className="btn btn-outline-primary btn-sm">
                              👁️ Ver
                            </button>
                            <button className="btn btn-outline-success btn-sm">
                              ✅ Aprobar
                            </button>
                            <button className="btn btn-outline-warning btn-sm">
                              ✏️ Corregir
                            </button>
                            <button className="btn btn-outline-danger btn-sm">
                              ❌ Rechazar
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RevisorExpedientes;