import React, { useState } from 'react';
import Layout from '../../components/Layout';

const TasadorValoraciones = () => {
  const [valoraciones] = useState([
    {
      id: 'VAL-2024-001',
      propiedad: 'Casa Familiar - Calle Los Próceres',
      cliente: 'Familia Gómez',
      ubicacion: 'Santo Domingo, Distrito Nacional',
      tipoPropiedad: 'residencial',
      valorEstimado: 'RD$ 4,500,000',
      estado: 'en_proceso',
      fechaSolicitud: '2024-01-15',
      prioridad: 'alta'
    },
    {
      id: 'VAL-2024-002',
      propiedad: 'Local Comercial - Avenida Winston Churchill',
      cliente: 'Comercial ABC Corp.',
      ubicacion: 'Santiago, Provincia Santiago',
      tipoPropiedad: 'comercial',
      valorEstimado: 'RD$ 8,200,000',
      estado: 'completada',
      fechaSolicitud: '2024-01-10',
      prioridad: 'media'
    },
    {
      id: 'VAL-2024-003',
      propiedad: 'Apartamento Ejecutivo - Centro de Negocios',
      cliente: 'Carlos Rodríguez',
      ubicacion: 'Santo Domingo, Distrito Nacional',
      tipoPropiedad: 'residencial',
      valorEstimado: 'RD$ 3,800,000',
      estado: 'pendiente_inspeccion',
      fechaSolicitud: '2024-01-18',
      prioridad: 'baja'
    },
  ]);

  const getTipoPropiedadBadge = (tipo: string) => {
    const tipos: { [key: string]: string } = {
      'residencial': 'bg-primary',
      'comercial': 'bg-info',
      'industrial': 'bg-warning',
      'terreno': 'bg-success'
    };
    return tipos[tipo] || 'bg-secondary';
  };

  const getEstadoBadge = (estado: string) => {
    const estados: { [key: string]: { label: string, color: string } } = {
      'pendiente_inspeccion': { label: 'Pendiente Inspección', color: 'bg-warning' },
      'en_proceso': { label: 'En Proceso', color: 'bg-info' },
      'completada': { label: 'Completada', color: 'bg-success' },
      'cancelada': { label: 'Cancelada', color: 'bg-danger' }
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
      <div className="tasador-valoraciones-page">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="page-title">💰 Valoraciones de Propiedades</h1>
            <p className="page-subtitle">Gestión de valoraciones y tasaciones inmobiliarias</p>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary">
              <span className="me-2">📈</span>
              Estadísticas
            </button>
            <button className="btn btn-primary">
              <span className="me-2">➕</span>
              Nueva Valoración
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
                    <h3 className="stat-number">6</h3>
                    <p className="stat-label">En Proceso</p>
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
                    <h3 className="stat-number">23</h3>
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
                  <div className="stat-icon bg-warning">
                    📅
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">4</h3>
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
                  <div className="stat-icon bg-primary">
                    💵
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">RD$45M</h3>
                    <p className="stat-label">Valor Total</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-4">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">📊 Valoraciones por Tipo de Propiedad</h6>
              </div>
              <div className="card-body">
                <div className="chart-placeholder">
                  <div className="d-flex justify-content-around align-items-center h-100">
                    <div className="text-center">
                      <div className="fs-1 mb-2">🏠</div>
                      <div className="fw-semibold">Residencial</div>
                      <div className="text-primary">65%</div>
                    </div>
                    <div className="text-center">
                      <div className="fs-1 mb-2">🏢</div>
                      <div className="fw-semibold">Comercial</div>
                      <div className="text-info">25%</div>
                    </div>
                    <div className="text-center">
                      <div className="fs-1 mb-2">🏭</div>
                      <div className="fw-semibold">Industrial</div>
                      <div className="text-warning">10%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">⚡ Acciones Rápidas</h6>
              </div>
              <div className="card-body">
                <div className="d-grid gap-2">
                  <button className="btn btn-outline-primary btn-sm">
                    📝 Nueva Inspección
                  </button>
                  <button className="btn btn-outline-success btn-sm">
                    📊 Generar Reporte
                  </button>
                  <button className="btn btn-outline-info btn-sm">
                    📧 Enviar Notificación
                  </button>
                  <button className="btn btn-outline-warning btn-sm">
                    📅 Programar Cita
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Valoraciones Recientes</h5>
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
                placeholder="Buscar valoración..."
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
                    <th>Tipo</th>
                    <th>Valor Estimado</th>
                    <th>Prioridad</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {valoraciones.map((valoracion) => {
                    const estadoInfo = getEstadoBadge(valoracion.estado);
                    return (
                      <tr key={valoracion.id}>
                        <td>
                          <span className="fw-semibold text-primary">{valoracion.id}</span>
                        </td>
                        <td>
                          <div className="fw-semibold">{valoracion.propiedad}</div>
                          <small className="text-muted">{valoracion.ubicacion}</small>
                        </td>
                        <td>{valoracion.cliente}</td>
                        <td>
                          <span className={`badge ${getTipoPropiedadBadge(valoracion.tipoPropiedad)}`}>
                            {valoracion.tipoPropiedad.charAt(0).toUpperCase() + valoracion.tipoPropiedad.slice(1)}
                          </span>
                        </td>
                        <td>
                          <span className="fw-semibold text-success">{valoracion.valorEstimado}</span>
                        </td>
                        <td>
                          <span className={`badge ${getPrioridadBadge(valoracion.prioridad)}`}>
                            {valoracion.prioridad.charAt(0).toUpperCase() + valoracion.prioridad.slice(1)}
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
                              👁️ Ver Detalles
                            </button>
                            <button className="btn btn-outline-success btn-sm">
                              📝 Actualizar
                            </button>
                            <button className="btn btn-outline-info btn-sm">
                              📎 Adjuntar Docs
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

export default TasadorValoraciones;