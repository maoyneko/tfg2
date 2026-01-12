import React, { useState } from 'react';
import Layout from '../../components/Layout';

const AgrimensorTasaciones = () => {
  const [tasaciones] = useState([
    {
      id: 'TAS-2024-001',
      propiedad: 'Residencia Familiar - Calle Principal 123',
      cliente: 'Ana López',
      ubicacion: 'Santo Domingo, Distrito Nacional',
      tipo: 'residencial',
      estado: 'en_progreso',
      fechaInicio: '2024-01-15',
      fechaEstimadaFin: '2024-02-15'
    },
    {
      id: 'TAS-2024-002',
      propiedad: 'Terreno Industrial 5 hectáreas',
      cliente: 'Empresa XYZ S.A.',
      ubicacion: 'Santiago, Provincia Santiago',
      tipo: 'industrial',
      estado: 'completada',
      fechaInicio: '2024-01-05',
      fechaEstimadaFin: '2024-01-20'
    },
    {
      id: 'TAS-2024-003',
      propiedad: 'Apartamento Centro Histórico',
      cliente: 'José Martínez',
      ubicacion: 'Santo Domingo, Distrito Nacional',
      tipo: 'comercial',
      estado: 'pendiente',
      fechaInicio: '2024-01-20',
      fechaEstimadaFin: '2024-02-05'
    },
  ]);

  const getTipoBadge = (tipo: string) => {
    const tipos: { [key: string]: string } = {
      'residencial': 'bg-primary',
      'comercial': 'bg-info',
      'industrial': 'bg-warning',
      'rural': 'bg-success'
    };
    return tipos[tipo] || 'bg-secondary';
  };

  const getEstadoBadge = (estado: string) => {
    const estados: { [key: string]: { label: string, color: string } } = {
      'pendiente': { label: 'Pendiente', color: 'bg-secondary' },
      'en_progreso': { label: 'En Progreso', color: 'bg-info' },
      'completada': { label: 'Completada', color: 'bg-success' },
      'cancelada': { label: 'Cancelada', color: 'bg-danger' }
    };
    return estados[estado] || { label: estado, color: 'bg-secondary' };
  };

  return (
    <Layout>
      <div className="agrimensor-tasaciones-page">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="page-title">🏗️ Tasaciones Activas</h1>
            <p className="page-subtitle">Gestión de tasaciones y evaluaciones profesionales</p>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary">
              <span className="me-2">📊</span>
              Reportes
            </button>
            <button className="btn btn-primary">
              <span className="me-2">➕</span>
              Nueva Tasación
            </button>
          </div>
        </div>

        <div className="stats-cards row g-4 mb-4">
          <div className="col-md-3">
            <div className="card stat-card">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="stat-icon bg-info">
                    🔄
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">8</h3>
                    <p className="stat-label">En Progreso</p>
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
                    <h3 className="stat-number">15</h3>
                    <p className="stat-label">Completadas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card stat-card">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="stat-icon bg-secondary">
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
                  <div className="stat-icon bg-warning">
                    💰
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">RD$2.5M</h3>
                    <p className="stat-label">Valor Total</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-4">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">📅 Próximas Fechas Límite</h6>
              </div>
              <div className="card-body">
                <div className="timeline">
                  <div className="timeline-item">
                    <div className="timeline-marker bg-warning"></div>
                    <div className="timeline-content">
                      <div className="fw-semibold">TAS-2024-001</div>
                      <small className="text-muted">Vence: 15 Feb 2024</small>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-marker bg-info"></div>
                    <div className="timeline-content">
                      <div className="fw-semibold">TAS-2024-003</div>
                      <small className="text-muted">Vence: 05 Feb 2024</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">📊 Rendimiento Mensual</h6>
              </div>
              <div className="card-body">
                <div className="performance-metrics">
                  <div className="metric-item">
                    <span className="metric-label">Tasaciones este mes:</span>
                    <span className="metric-value">12</span>
                  </div>
                  <div className="metric-item">
                    <span className="metric-label">Tiempo promedio:</span>
                    <span className="metric-value">8 días</span>
                  </div>
                  <div className="metric-item">
                    <span className="metric-label">Satisfacción cliente:</span>
                    <span className="metric-value">4.8/5 ⭐</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Tasaciones Recientes</h5>
            <div className="d-flex gap-2">
              <select className="form-select form-select-sm" style={{ width: '150px' }}>
                <option value="">Todos los tipos</option>
                <option value="residencial">Residencial</option>
                <option value="comercial">Comercial</option>
                <option value="industrial">Industrial</option>
              </select>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Buscar tasación..."
                style={{ width: '200px' }}
              />
            </div>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Propiedad</th>
                    <th>Cliente</th>
                    <th>Ubicación</th>
                    <th>Tipo</th>
                    <th>Estado</th>
                    <th>Fecha Inicio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {tasaciones.map((tasacion) => {
                    const estadoInfo = getEstadoBadge(tasacion.estado);
                    return (
                      <tr key={tasacion.id}>
                        <td>
                          <span className="fw-semibold text-primary">{tasacion.id}</span>
                        </td>
                        <td>
                          <div className="fw-semibold">{tasacion.propiedad}</div>
                        </td>
                        <td>{tasacion.cliente}</td>
                        <td>
                          <small>{tasacion.ubicacion}</small>
                        </td>
                        <td>
                          <span className={`badge ${getTipoBadge(tasacion.tipo)}`}>
                            {tasacion.tipo.charAt(0).toUpperCase() + tasacion.tipo.slice(1)}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${estadoInfo.color}`}>
                            {estadoInfo.label}
                          </span>
                        </td>
                        <td>{tasacion.fechaInicio}</td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button className="btn btn-outline-primary btn-sm">
                              👁️ Ver Detalles
                            </button>
                            <button className="btn btn-outline-success btn-sm">
                              📝 Actualizar
                            </button>
                            <button className="btn btn-outline-info btn-sm">
                              📎 Documentos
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

export default AgrimensorTasaciones;