import React, { useState } from 'react';
import Layout from '../../components/Layout';

const ConsultorBusqueda = () => {
  const [searchResults] = useState([
    {
      id: 'EXP-2024-001',
      tipo: 'Tasación Residencial',
      propietario: 'Ana López',
      ubicacion: 'Santo Domingo, Distrito Nacional',
      fecha: '2024-01-15',
      estado: 'aprobado',
      valor: 'RD$ 4,500,000'
    },
    {
      id: 'EXP-2024-002',
      tipo: 'Mensura Industrial',
      propietario: 'Empresa XYZ S.A.',
      ubicacion: 'Santiago, Provincia Santiago',
      fecha: '2024-01-10',
      estado: 'en_revision',
      valor: 'RD$ 15,200,000'
    },
    {
      id: 'EXP-2024-003',
      tipo: 'Tasación Comercial',
      propietario: 'José Martínez',
      ubicacion: 'Santo Domingo, Distrito Nacional',
      fecha: '2024-01-08',
      estado: 'aprobado',
      valor: 'RD$ 8,750,000'
    },
  ]);

  const [filtros, setFiltros] = useState({
    tipo: '',
    ubicacion: '',
    fechaDesde: '',
    fechaHasta: '',
    estado: ''
  });

  const getEstadoBadge = (estado: string) => {
    const estados: { [key: string]: { label: string, color: string } } = {
      'aprobado': { label: 'Aprobado', color: 'bg-success' },
      'en_revision': { label: 'En Revisión', color: 'bg-info' },
      'pendiente': { label: 'Pendiente', color: 'bg-warning' },
      'rechazado': { label: 'Rechazado', color: 'bg-danger' }
    };
    return estados[estado] || { label: estado, color: 'bg-secondary' };
  };

  const handleFiltroChange = (campo: string, valor: string) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  return (
    <Layout>
      <div className="consultor-busqueda-page">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="page-title">🔍 Búsqueda de Expedientes</h1>
            <p className="page-subtitle">Consulta expedientes y tasaciones del sistema</p>
          </div>
          <button className="btn btn-outline-primary">
            <span className="me-2">📊</span>
            Exportar Resultados
          </button>
        </div>

        {/* Filtros de búsqueda */}
        <div className="card mb-4">
          <div className="card-header">
            <h6 className="mb-0">🔎 Filtros de Búsqueda</h6>
          </div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label">Tipo de Expediente</label>
                <select
                  className="form-select"
                  value={filtros.tipo}
                  onChange={(e) => handleFiltroChange('tipo', e.target.value)}
                >
                  <option value="">Todos los tipos</option>
                  <option value="residencial">Tasación Residencial</option>
                  <option value="comercial">Tasación Comercial</option>
                  <option value="industrial">Tasación Industrial</option>
                  <option value="mensura">Mensura</option>
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Ubicación</label>
                <select
                  className="form-select"
                  value={filtros.ubicacion}
                  onChange={(e) => handleFiltroChange('ubicacion', e.target.value)}
                >
                  <option value="">Todas las ubicaciones</option>
                  <option value="sd">Santo Domingo</option>
                  <option value="santiago">Santiago</option>
                  <option value="puertoplata">Puerto Plata</option>
                  <option value="otro">Otra</option>
                </select>
              </div>
              <div className="col-md-2">
                <label className="form-label">Fecha Desde</label>
                <input
                  type="date"
                  className="form-control"
                  value={filtros.fechaDesde}
                  onChange={(e) => handleFiltroChange('fechaDesde', e.target.value)}
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Fecha Hasta</label>
                <input
                  type="date"
                  className="form-control"
                  value={filtros.fechaHasta}
                  onChange={(e) => handleFiltroChange('fechaHasta', e.target.value)}
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Estado</label>
                <select
                  className="form-select"
                  value={filtros.estado}
                  onChange={(e) => handleFiltroChange('estado', e.target.value)}
                >
                  <option value="">Todos los estados</option>
                  <option value="aprobado">Aprobado</option>
                  <option value="en_revision">En Revisión</option>
                  <option value="pendiente">Pendiente</option>
                  <option value="rechazado">Rechazado</option>
                </select>
              </div>
            </div>
            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-primary">
                <span className="me-2">🔍</span>
                Buscar
              </button>
              <button className="btn btn-outline-secondary">
                <span className="me-2">🔄</span>
                Limpiar Filtros
              </button>
            </div>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="stats-cards row g-4 mb-4">
          <div className="col-md-3">
            <div className="card stat-card">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="stat-icon bg-primary">
                    📄
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">156</h3>
                    <p className="stat-label">Total Expedientes</p>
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
                    <h3 className="stat-number">142</h3>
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
                  <div className="stat-icon bg-info">
                    🔄
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">8</h3>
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
                  <div className="stat-icon bg-warning">
                    💰
                  </div>
                  <div className="ms-3">
                    <h3 className="stat-number">RD$850M</h3>
                    <p className="stat-label">Valor Total</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resultados de búsqueda */}
        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Resultados de Búsqueda</h5>
            <div className="text-muted">
              Mostrando {searchResults.length} de 156 resultados
            </div>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID Expediente</th>
                    <th>Tipo</th>
                    <th>Propietario</th>
                    <th>Ubicación</th>
                    <th>Fecha</th>
                    <th>Valor</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {searchResults.map((resultado) => {
                    const estadoInfo = getEstadoBadge(resultado.estado);
                    return (
                      <tr key={resultado.id}>
                        <td>
                          <span className="fw-semibold text-primary">{resultado.id}</span>
                        </td>
                        <td>{resultado.tipo}</td>
                        <td>{resultado.propietario}</td>
                        <td>{resultado.ubicacion}</td>
                        <td>{resultado.fecha}</td>
                        <td>
                          <span className="fw-semibold text-success">{resultado.valor}</span>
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
                            <button className="btn btn-outline-info btn-sm">
                              📄 Ver Documentos
                            </button>
                            <button className="btn btn-outline-success btn-sm">
                              📊 Ver Reporte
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

        {/* Información adicional */}
        <div className="row g-4 mt-4">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">📊 Tipos de Expedientes Más Consultados</h6>
              </div>
              <div className="card-body">
                <div className="chart-placeholder">
                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span>Residencial</span>
                      <span>65%</span>
                    </div>
                    <div className="progress" style={{ height: '8px' }}>
                      <div className="progress-bar bg-primary" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span>Comercial</span>
                      <span>25%</span>
                    </div>
                    <div className="progress" style={{ height: '8px' }}>
                      <div className="progress-bar bg-info" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span>Industrial</span>
                      <span>10%</span>
                    </div>
                    <div className="progress" style={{ height: '8px' }}>
                      <div className="progress-bar bg-warning" style={{ width: '10%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">📅 Actividad Reciente</h6>
              </div>
              <div className="card-body">
                <div className="timeline">
                  <div className="timeline-item">
                    <div className="timeline-marker bg-success"></div>
                    <div className="timeline-content">
                      <div className="fw-semibold">Nuevo expediente aprobado</div>
                      <small className="text-muted">EXP-2024-001 • Hace 2 horas</small>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-marker bg-info"></div>
                    <div className="timeline-content">
                      <div className="fw-semibold">Expediente en revisión</div>
                      <small className="text-muted">EXP-2024-002 • Hace 5 horas</small>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-marker bg-primary"></div>
                    <div className="timeline-content">
                      <div className="fw-semibold">Consulta realizada</div>
                      <small className="text-muted">Usuario: María González • Hace 1 día</small>
                    </div>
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

export default ConsultorBusqueda;