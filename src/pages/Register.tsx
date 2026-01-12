import React, { useState } from 'react';
// import './Register.css'; 
import InputField from '../components/InputField';
import SuccessModal from '../components/SuccessModal';
import { useNavigate } from 'react-router-dom';

//la url de la api debe ser cambiada
const API_BASE_URL = 'http://localhost:8080';

interface RegisterProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  nombre: string;
  apellido: string;
  cedula: string;
  telefono: string;
  codiaNumber: string;
  correo: string;
  contrasena: string;
  confirmarContrasena: string;
}

interface FieldError {
  field: string;
  message: string;
}

interface RegisterPayload {
  nombre: string;
  apellido: string;
  cedula: string;
  telefono: string;
  correo: string;
  contrasena: string;
  confirmarContrasena: string;
  rol: string;
  codia?: string;
}

const Register = ({ isOpen, onClose }: RegisterProps) => {
  const [selectedRole, setSelectedRole] = useState<string>('revisor');
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    apellido: '',
    cedula: '',
    telefono: '',
    codiaNumber: '',
    correo: '',
    contrasena: '',
    confirmarContrasena: '',
  });
  const [registerError, setRegisterError] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<FieldError[]>([]);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState<boolean>(false); // Nuevo estado para el modal de éxito
  const navigate = useNavigate(); // Hook para la navegación

  const clearFieldError = (fieldName: string) => {
    setFieldErrors(prev => prev.filter(error => error.field !== fieldName));
  };

  const addFieldError = (field: string, message: string) => {
    setFieldErrors(prev => {
      const filtered = prev.filter(error => error.field !== field);
      return [...filtered, { field, message }];
    });
  };

  const getFieldError = (fieldName: string) => {
    return fieldErrors.find(error => error.field === fieldName)?.message || '';
  };

  const validateUniqueFields = async () => {
    const errors: FieldError[] = [];

    // Validar cédula
    if (formData.cedula) {
      try {
        const response = await fetch(`${API_BASE_URL}/users/check-field`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ field: 'cedula', value: formData.cedula }),
        });
        const data = await response.json();
        if (!data.available) {
          errors.push({ field: 'cedula', message: 'Esta cédula ya está registrada en el sistema.' });
        }
      } catch (error) {
        console.error('Error validando cédula:', error);
      }
    }

    // Validar correo
    if (formData.correo) {
      try {
        const response = await fetch(`${API_BASE_URL}/users/check-field`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ field: 'correo', value: formData.correo }),
        });
        const data = await response.json();
        if (!data.available) {
          errors.push({ field: 'correo', message: 'Este correo electrónico ya está registrado.' });
        }
      } catch (error) {
        console.error('Error validando correo:', error);
      }
    }

    // Validar teléfono
    if (formData.telefono) {
      try {
        const response = await fetch(`${API_BASE_URL}/users/check-field`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ field: 'telefono', value: formData.telefono }),
        });
        const data = await response.json();
        if (!data.available) {
          errors.push({ field: 'telefono', message: 'Este número de teléfono ya está registrado.' });
        }
      } catch (error) {
        console.error('Error validando teléfono:', error);
      }
    }

    // Validar CODIA si aplica
    if ((selectedRole === 'agrimensor' || selectedRole === 'tasador') && formData.codiaNumber) {
      try {
        const response = await fetch(`${API_BASE_URL}/users/check-field`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ field: 'codia', value: formData.codiaNumber }),
        });
        const data = await response.json();
        if (!data.available) {
          errors.push({ field: 'codiaNumber', message: 'Este número de CODIA ya está registrado.' });
        }
      } catch (error) {
        console.error('Error validando CODIA:', error);
      }
    }

    setFieldErrors(errors);
    return errors.length === 0;
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedRole(e.target.value);
    if (e.target.value !== 'agrimensor' && e.target.value !== 'tasador') {
      setFormData((prevData) => ({
        ...prevData,
        codiaNumber: '',
      }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));

    // Limpiar errores del campo específico cuando el usuario empiece a escribir
    clearFieldError(id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRegisterError('');
    setFieldErrors([]);
    // setIsSuccessModalOpen(false); // Eliminar
    // console.log('Intentando registrar usuario con:', { selectedRole, formData });

    // Validar que las contraseñas coincidan
    if (formData.contrasena !== formData.confirmarContrasena) {
      setRegisterError('Las contraseñas no coinciden.');
      return;
    }

    // Validar campos únicos antes de enviar
    const isValid = await validateUniqueFields();
    if (!isValid) {
      setRegisterError('Por favor corrige los errores en los campos marcados.');
      return;
    }

    try {
      const payload: RegisterPayload = {
        nombre: formData.nombre,
        apellido: formData.apellido,
        cedula: formData.cedula,
        telefono: formData.telefono,
        correo: formData.correo,
        contrasena: formData.contrasena,
        confirmarContrasena: formData.confirmarContrasena,
        rol: selectedRole,
      };

      if (selectedRole === 'agrimensor' || selectedRole === 'tasador') {
        payload.codia = formData.codiaNumber;
      }

      const response = await fetch(`${API_BASE_URL}/users/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        // console.log('Registro exitoso!', data);
        setIsSuccessModalOpen(true); // Abrir el modal de éxito
        // onClose(); // Ya no se cierra directamente, se hace desde el modal de éxito
      } else {
        // Manejar errores específicos del backend
        if (data.errors && Array.isArray(data.errors)) {
          // Si el backend devuelve un array de errores por campo
          setFieldErrors(data.errors);
          setRegisterError('Por favor corrige los errores en los campos marcados.');
        } else if (data.error) {
          // Si es un error general
          if (data.error.includes('correo') || data.error.includes('email')) {
            addFieldError('correo', 'Este correo electrónico ya está registrado.');
          } else if (data.error.includes('cedula') || data.error.includes('cédula')) {
            addFieldError('cedula', 'Esta cédula ya está registrada en el sistema.');
          } else if (data.error.includes('telefono') || data.error.includes('teléfono')) {
            addFieldError('telefono', 'Este número de teléfono ya está registrado.');
          } else if (data.error.includes('codia') || data.error.includes('CODIA')) {
            addFieldError('codiaNumber', 'Este número de CODIA ya está registrado.');
          } else {
            setRegisterError(data.error);
          }
        } else {
          setRegisterError('Error desconocido al registrar usuario.');
        }
        // console.log('Error al registrar usuario:', data.error);
      }
    } catch (error) {
      setRegisterError('Ocurrió un error de red. Inténtalo de nuevo más tarde.');
      console.error('Error durante el registro:', error);
    }
  };

  // Eliminar handleClose o ajustarla si es necesario
  // const handleClose = () => {
  //   alert('Cerrar modal - aquí se manejaría la navegación o el estado del modal');
  // };

  // Eliminar closeSuccessModal o ajustarla si es necesario
  // const closeSuccessModal = () => {
  //   setIsSuccessModalOpen(false);
  //   navigate('/');
  // };

  const handleSuccessModalClose = () => {
    setIsSuccessModalOpen(false); // Cerrar el modal de éxito
    onClose(); // Cerrar el modal de registro y redirigir al login (manejado en Login.js)
  };

  return isOpen ? (
    <div className="modal register-modal show d-block" tabIndex={-1} role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered" role="document" style={{ maxWidth: '700px' }}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title"> Crear Nueva Cuenta 🚀</h5>
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p className="text-muted mb-4">Complete el formulario para solicitar acceso al sistema.</p>
            <form onSubmit={handleSubmit}>
              {/* 1. TIPO DE USUARIO */}
              <div className="mb-5">
                <h3 className="register-section-title">1. Tipo de Usuario 👤</h3>
                <p className="text-muted mb-4">Seleccione el rol que mejor describe su función <span className="text-danger">*</span></p>

                <div className="row g-3 mb-4">
                  {[
                    {
                      value: 'agrimensor',
                      title: '🏗️ Agrimensor / Tasador',
                      description: 'Realiza tasaciones y mensuras profesionales',
                      icon: '📐'
                    },
                    // {
                    //   value: 'tasador',
                    //   title: '💰 Tasador',
                    //   description: 'Especialista en valoración de propiedades',
                    //   icon: '🏠'
                    // },
                    {
                      value: 'revisor tecnico',
                      title: '🔍 Revisor Técnico',
                      description: 'Valida expedientes y documentación (DGCN)',
                      icon: '✅'
                    },
                    {
                      value: 'administrador',
                      title: '⚙️ Administrador',
                      description: 'Gestión completa del sistema y usuarios',
                      icon: '👑'
                    },
                    {
                      value: 'consultor',
                      title: '📊 Consultor',
                      description: 'Acceso de solo lectura para consultas',
                      icon: '👁️'
                    },
                  ].map((role) => (
                    <div className="col-md-6" key={role.value}>
                      <label
                        className={`role-card d-flex align-items-center ${selectedRole === role.value ? 'selected' : ''}`}
                        style={{ cursor: 'pointer' }}
                      >
                        <input
                          type="radio"
                          name="role"
                          value={role.value}
                          checked={selectedRole === role.value}
                          onChange={handleRoleChange}
                          className="form-check-input me-3"
                          style={{ display: 'none' }}
                        />
                        <div className="d-flex align-items-center w-100">
                          <span className="fs-4 me-3">{role.icon}</span>
                          <div className="flex-grow-1">
                            <h6 className="card-title mb-1">{role.title}</h6>
                            <p className="card-text mb-0">{role.description}</p>
                          </div>
                          {selectedRole === role.value && (
                            <span className="text-primary fs-5">✓</span>
                          )}
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. INFORMACIÓN PERSONAL */}
              <div className="mb-5">
                <h3 className="register-section-title">2. 📋 Información Personal</h3>
                <div className="row g-4">
                  <div className="col-md-6">
                    <InputField
                      label="Nombre(s)"
                      type="text"
                      id="nombre"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      required={true}
                      bootstrapClasses="form-control"
                      error={getFieldError('nombre')}
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Apellido(s)"
                      type="text"
                      id="apellido"
                      value={formData.apellido}
                      onChange={handleInputChange}
                      required={true}
                      bootstrapClasses="form-control"
                      error={getFieldError('apellido')}
                    />
                  </div>
                </div>
                <div className="row g-4 mt-3">
                  <div className="col-md-6">
                    <InputField
                      label="Cédula de Identidad"
                      type="text"
                      id="cedula"
                      value={formData.cedula}
                      onChange={(e) => {
                        handleInputChange(e);
                        clearFieldError('cedula');
                      }}
                      required={true}
                      bootstrapClasses="form-control"
                      error={getFieldError('cedula')}
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Teléfono Móvil"
                      type="text"
                      id="telefono"
                      value={formData.telefono}
                      onChange={(e) => {
                        handleInputChange(e);
                        clearFieldError('telefono');
                      }}
                      required={true}
                      bootstrapClasses="form-control"
                      error={getFieldError('telefono')}
                    />
                  </div>
                </div>
              </div>

              {(selectedRole === 'agrimensor' || selectedRole === 'tasador') && (
                <div className="row g-4 mt-3">
                  <div className="col-12">
                    <InputField
                      label="CODIA Número de colegiatura"
                      type="text"
                      id="codiaNumber"
                      value={formData.codiaNumber}
                      onChange={(e) => {
                        handleInputChange(e);
                        clearFieldError('codiaNumber');
                      }}
                      required={false}
                      bootstrapClasses="form-control"
                      error={getFieldError('codiaNumber')}
                    />
                  </div>
                </div>
              )}

              {/* 3. SEGURIDAD DE LA CUENTA */}
              <div className="mb-5">
                <h3 className="register-section-title">3. 🔐 Seguridad de la Cuenta</h3>
                <div className="row g-4">
                  <div className="col-12">
                    <InputField
                      label="Correo Electrónico"
                      type="email"
                      id="correo"
                      placeholder="ejemplo@correo.com"
                      value={formData.correo}
                      onChange={handleInputChange}
                      required={true}
                      icon="✉️"
                      bootstrapClasses="form-control"
                    />
                  </div>
                </div>
                <div className="row g-4 mt-3">
                  <div className="col-md-6">
                    <InputField
                      label="Contraseña"
                      type="password"
                      id="contrasena"
                      placeholder="Mínimo 8 caracteres"
                      value={formData.contrasena}
                      onChange={handleInputChange}
                      required={true}
                      icon="🔒"
                      bootstrapClasses="form-control"
                      hintText="Mínimo 8 caracteres"
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Confirmar Contraseña"
                      type="password"
                      id="confirmarContrasena"
                      value={formData.confirmarContrasena}
                      onChange={handleInputChange}
                      required={true}
                      icon="✔️"
                      bootstrapClasses="form-control"
                    />
                  </div>
                </div>
              </div>

              {registerError && <p className="text-danger text-center mb-3">{registerError}</p>}

              <button type="submit" className="btn btn-primary w-100 py-3 d-flex justify-content-center align-items-center">
                <span className="fw-semibold">Crear Cuenta</span>
                <span className="ms-2 fs-5">🚀</span>
              </button>
            </form>
            <div className="register-modal modal-footer-text">
              <small>© 2025 Grupo #2 - Pasantía UAPA</small>
            </div>
          </div>
        </div>
        {isSuccessModalOpen && <SuccessModal isOpen={isSuccessModalOpen} onClose={handleSuccessModalClose} message="¡Tu cuenta ha sido creada exitosamente! Ahora puedes iniciar sesión." />} {/* Renderizar el modal de éxito */}
      </div>
    </div>
  ) : null;
};

export default Register;
