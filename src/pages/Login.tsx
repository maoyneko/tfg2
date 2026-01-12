import React, { useState, useContext } from 'react';

import InputField from '../components/InputField';
import Register from './Register'; 
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext, AuthContextType } from '../context/AuthContext';

//cambia esta url cuando la api este en producion
const API_BASE_URL = 'http://localhost:8080';

const Login = () => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string>('');
  const navigate = useNavigate();
  const { login } = useContext(AuthContext) as AuthContextType;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError('');

    try {
      const response = await fetch(`${API_BASE_URL}/users/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ correo: username, contrasena: password }),
      });

      const data = await response.json();

      if (response.ok) {
    
        login(data.user.rol, data.user.nombre);
        navigate('/dashboard');
      } else {
        setLoginError(data.error || 'Error desconocido al iniciar sesión');
       
      }
    } catch (error) {
      setLoginError('Ocurrió un error de red. Inténtalo de nuevo más tarde.');
      console.error('Error durante el inicio de sesión:', error);
    }
  };

  const openRegisterModal = () => {
    setIsRegisterModalOpen(true);
  };

  const closeRegisterModal = () => {
    setIsRegisterModalOpen(false);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Logo Section */}
        <div className="text-center mb-2">
          <div className="login-logo">
            <span role="img" aria-label="flag">⛳</span>
          </div>
          <h1 className="login-title">EvaluoTrack RD</h1>
          <p className="login-subtitle">Sistema de Evaluación y Seguimiento</p>
          <h1 className="login-title">LOGIN</h1>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mb-3">
          <div className="mb-3">
            <InputField
              label="Correo Electrónico"
              type="email"
              placeholder="usuario@ejemplo.com"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              icon="✉️"
              bootstrapClasses="form-control"
              id="username"
              required={true}
            />
          </div>

          <div className="mb-2">
            <InputField
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon="🔒"
              bootstrapClasses="form-control"
              id="password"
              required={true}
            />
          </div>

          {loginError && (
            <div className="alert alert-danger py-1 mb-2" role="alert">
              <small>{loginError}</small>
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100 mb-1 py-2">
            <span className="fw-semibold">Iniciar Sesión</span>
            <span className="ms-2">🚀</span>
          </button>
        </form>

        {/* Register Link */}
        <div className="text-center mb-1">
          <span className="text-muted small">¿No tienes cuenta? </span>
          <Link to="#" onClick={openRegisterModal} className="text-primary fw-semibold small">
            Crear cuenta
          </Link>
        </div>

        {/* Footer */}
        <div className="login-footer">
          <small>© 2025 Grupo #2 - Pasantía UAPA</small>
        </div>
      </div>

      {isRegisterModalOpen && <Register isOpen={isRegisterModalOpen} onClose={closeRegisterModal} />}
    </div>
  );
};

export default Login;
