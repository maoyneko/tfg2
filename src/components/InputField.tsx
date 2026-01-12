import React from 'react';

interface InputFieldProps {
  label: string;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: React.ReactNode;
  required?: boolean;
  bootstrapClasses?: string;
  hintText?: string;
  id: string;
  error?: string;
}

const InputField = ({ label, type, placeholder, value, onChange, icon, required, bootstrapClasses, hintText, id, error }: InputFieldProps) => {
  return (
    <div className="mb-2">
      <label htmlFor={id} className="form-label text-dark"> {/* Label en texto oscuro, usando 'id' */}
        {label} {required && <span className="text-danger">*</span>}
      </label>
      <div className="input-group">
        {icon && <span className="input-group-text text-dark">{icon}</span>} {/* Icono en texto oscuro */}
        <input
          type={type}
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${bootstrapClasses || "form-control"} ${error ? 'is-invalid' : ''}`}
          required={required}
          style={{ borderColor: error ? '#dc3545' : '#ced4da' }} /* Borde rojo si hay error */
        />
      </div>
      {error && <div className="invalid-feedback d-block mb-1">{error}</div>} {/* Mostrar error */}
      {hintText && !error && <div className="form-text text-muted mt-1">{hintText}</div>} {/* HintText en text-muted */}
    </div>
  );
};

export default InputField;
