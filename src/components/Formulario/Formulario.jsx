// src/components/Formulario/Formulario.jsx
import React, { useState } from 'react';
import Base from '../Layout/base';

const Formulario = ({ 
  onSubmit,
  initialData = {},
  title = "Agregar paciente"
}) => {
  // Estado del formulario con los nuevos campos
  const [formData, setFormData] = useState({
    controlNumber: initialData.controlNumber || '',
    name: initialData.name || '',
    lastName: initialData.lastName || '',
    age: initialData.age || '',
    gender: initialData.gender || '',
    birthDate: initialData.birthDate || '',
    weight: initialData.weight || '',
    size: initialData.size || '',
    email: initialData.email || '',
    password: initialData.password || ''
  });

  // Estados para validación y feedback
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Breadcrumbs
  const breadcrumbs = [
    { label: 'Home', href: 'index.html', icon: 'fas fa-home' },
    { label: 'Pacientes', href: 'paciente.html' },
    { label: 'Agregar pacientes', active: true }
  ];

  // Manejar cambios en inputs
  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'radio' ? value : value
    }));

    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    // Limpiar mensaje de éxito
    if (successMessage) {
      setSuccessMessage('');
    }
  };

  // Validar formulario
  const validateForm = () => {
    const newErrors = {};

    if (!formData.controlNumber.trim()) {
      newErrors.controlNumber = 'El número de control es obligatorio';
    }

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es obligatorio';
    }

    if (!formData.age || isNaN(formData.age)) {
      newErrors.age = 'La edad debe ser un número válido';
    }

    if (!formData.gender) {
      newErrors.gender = 'Debe seleccionar el género';
    }

    if (!formData.birthDate) {
      newErrors.birthDate = 'La fecha de nacimiento es obligatoria';
    }

    if (formData.weight && isNaN(formData.weight)) {
      newErrors.weight = 'El peso debe ser un número válido';
    }

    if (formData.size && isNaN(formData.size)) {
      newErrors.size = 'La talla debe ser un número válido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El formato del email no es válido';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'La contraseña es obligatoria';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Función para mapear el género al formato correcto
  const mapGenderToFormat = (gender) => {
    const genderMap = {
      'masculino': 'M',
      'femenino': 'F'
    };
    return genderMap[gender] || gender;
  };

  // Función para crear usuario en la API
  const createUserInAPI = async (userData) => {
    try {
      // Formatear los datos exactamente como la API los espera
      const apiData = {
        controlNumber: userData.controlNumber.toString(),
        name: userData.name.trim(),
        lastName: userData.lastName.trim(),
        age: parseInt(userData.age),
        gender: mapGenderToFormat(userData.gender), // Convertir a "M" o "F"
        birthDate: userData.birthDate,
        weight: userData.weight ? parseFloat(userData.weight) : null,
        size: userData.size ? parseInt(userData.size) : null,
        email: userData.email.trim(),
        password: userData.password
      };

      console.log('Datos enviados a la API:', apiData);

      const response = await fetch('https://medico-api-rnop.onrender.com/api/v1/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiData)
      });

      // Manejo mejorado de errores
      if (!response.ok) {
        let errorMessage;
        
        try {
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            const errorData = await response.json();
            errorMessage = errorData.message || errorData.error || `Error ${response.status}`;
          } else {
            const errorText = await response.text();
            errorMessage = errorText || `Error ${response.status}: ${response.statusText}`;
          }
        } catch (parseError) {
          errorMessage = `Error ${response.status}: ${response.statusText}`;
        }
        
        throw new Error(errorMessage);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error al crear usuario:', error);
      throw error;
    }
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage('');

    try {
      // Si se proporciona una función onSubmit, la llamamos
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Llamar a la API para crear el usuario
        const result = await createUserInAPI(formData);
        console.log('Usuario creado exitosamente:', result);
        
        // Mostrar mensaje de éxito
        setSuccessMessage('Paciente creado exitosamente');
        
        // Reiniciar formulario después de 2 segundos
        setTimeout(() => {
          setFormData({
            controlNumber: '',
            name: '',
            lastName: '',
            age: '',
            gender: '',
            birthDate: '',
            weight: '',
            size: '',
            email: '',
            password: ''
          });
          setSuccessMessage('');
        }, 2000);
      }
    } catch (error) {
      console.error('Error al enviar formulario:', error);
      setErrors({ 
        submit: error.message || 'Error al crear paciente. Por favor intente de nuevo.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Base title="Formulario de Pacientes">
      {/* Header */}
      <div className="header pb-6">
        <div className="container-fluid">
          <div className="header-body">
            <div className="row align-items-center py-4 text-right">
              <div className="col-lg-12 col-7">
                <h6 className="h2 text-black-50 d-inline-block mb-0">Agregar pacientes</h6>
                <nav aria-label="breadcrumb" className="d-none d-md-inline-block ml-md-4">
                  <ol className="breadcrumb breadcrumb-links breadcrumb-dark">
                    {breadcrumbs.map((item, index) => (
                      <li 
                        key={index}
                        className={`breadcrumb-item ${item.active ? 'active' : ''}`}
                        {...(item.active && { 'aria-current': 'page' })}
                      >
                        {item.active ? (
                          item.label
                        ) : (
                          <a href={item.href}>
                            {item.icon && <i className={item.icon}></i>}
                            {!item.icon && item.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido del formulario */}
      <div className="container-fluid mt--6">
        <div className="row justify-content-center">
          <div className="col-xl-12 order-xl-1">
            <div className="card">
              <div className="card-header">
                <div className="row align-items-center">
                  <div className="col-8">
                    <h3 className="mb-0">{title}</h3>
                  </div>
                </div>
              </div>
              
              <div className="card-body">
                {/* Mensaje de éxito */}
                {successMessage && (
                  <div className="alert alert-success alert-dismissible fade show" role="alert">
                    <span className="alert-inner--icon">
                      <i className="ni ni-like-2"></i>
                    </span>
                    <span className="alert-inner--text">
                      <strong>Éxito!</strong> {successMessage}
                    </span>
                  </div>
                )}

                {/* Mensaje de error general */}
                {errors.submit && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <span className="alert-inner--icon">
                      <i className="ni ni-support-16"></i>
                    </span>
                    <span className="alert-inner--text">
                      <strong>Error!</strong> {errors.submit}
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="pl-lg-4">
                    {/* Número de Control y Nombre */}
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="controlNumber">
                            Número de Control <span className="text-red">*</span>
                          </label>
                          <input
                            type="text"
                            id="controlNumber"
                            name="controlNumber"
                            className={`form-control ${errors.controlNumber ? 'is-invalid' : ''}`}
                            placeholder="Ej: 20010102"
                            value={formData.controlNumber}
                            onChange={handleInputChange}
                            required
                          />
                          {errors.controlNumber && (
                            <div className="invalid-feedback">{errors.controlNumber}</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="name">
                            Nombre <span className="text-red">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                            placeholder="Ej: John"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                          />
                          {errors.name && (
                            <div className="invalid-feedback">{errors.name}</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Apellido y Edad */}
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="lastName">
                            Apellido <span className="text-red">*</span>
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                            placeholder="Ej: Doe"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required
                          />
                          {errors.lastName && (
                            <div className="invalid-feedback">{errors.lastName}</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="age">
                            Edad <span className="text-red">*</span>
                          </label>
                          <input
                            type="number"
                            id="age"
                            name="age"
                            className={`form-control ${errors.age ? 'is-invalid' : ''}`}
                            placeholder="Ej: 24"
                            value={formData.age}
                            onChange={handleInputChange}
                            min="0"
                            max="150"
                            required
                          />
                          {errors.age && (
                            <div className="invalid-feedback">{errors.age}</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Género y Fecha de Nacimiento */}
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label">
                            Género <span className="text-red">*</span>
                          </label>
                          <div className="radio-group mt-2">
                            <div className="custom-control custom-radio mb-2">
                              <input
                                type="radio"
                                id="gender-masculino"
                                name="gender"
                                value="masculino"
                                className={`custom-control-input ${errors.gender ? 'is-invalid' : ''}`}
                                checked={formData.gender === 'masculino'}
                                onChange={handleInputChange}
                                required
                              />
                              <label className="custom-control-label" htmlFor="gender-masculino">
                                Masculino (M)
                              </label>
                            </div>
                            <div className="custom-control custom-radio">
                              <input
                                type="radio"
                                id="gender-femenino"
                                name="gender"
                                value="femenino"
                                className={`custom-control-input ${errors.gender ? 'is-invalid' : ''}`}
                                checked={formData.gender === 'femenino'}
                                onChange={handleInputChange}
                              />
                              <label className="custom-control-label" htmlFor="gender-femenino">
                                Femenino (F)
                              </label>
                            </div>
                          </div>
                          {errors.gender && (
                            <div className="invalid-feedback d-block">{errors.gender}</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="birthDate">
                            Fecha de Nacimiento <span className="text-red">*</span>
                          </label>
                          <input
                            type="date"
                            id="birthDate"
                            name="birthDate"
                            className={`form-control ${errors.birthDate ? 'is-invalid' : ''}`}
                            value={formData.birthDate}
                            onChange={handleInputChange}
                            required
                          />
                          {errors.birthDate && (
                            <div className="invalid-feedback">{errors.birthDate}</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Peso y Talla */}
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="weight">
                            Peso (KG)
                          </label>
                          <input
                            type="number"
                            id="weight"
                            name="weight"
                            className={`form-control ${errors.weight ? 'is-invalid' : ''}`}
                            placeholder="Ej: 68"
                            value={formData.weight}
                            onChange={handleInputChange}
                            min="0"
                            step="0.1"
                          />
                          {errors.weight && (
                            <div className="invalid-feedback">{errors.weight}</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="size">
                            Talla (CM)
                          </label>
                          <input
                            type="number"
                            id="size"
                            name="size"
                            className={`form-control ${errors.size ? 'is-invalid' : ''}`}
                            placeholder="Ej: 175"
                            value={formData.size}
                            onChange={handleInputChange}
                            min="0"
                            step="1"
                          />
                          {errors.size && (
                            <div className="invalid-feedback">{errors.size}</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Email y Contraseña */}
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="email">
                            Email <span className="text-red">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            placeholder="Ej: john.doe@email.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                          />
                          {errors.email && (
                            <div className="invalid-feedback">{errors.email}</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="password">
                            Contraseña <span className="text-red">*</span>
                          </label>
                          <input
                            type="password"
                            id="password"
                            name="password"
                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                            placeholder="Mínimo 6 caracteres"
                            value={formData.password}
                            onChange={handleInputChange}
                            required
                          />
                          {errors.password && (
                            <div className="invalid-feedback">{errors.password}</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Botón de envío */}
                    <div className="row">
                      <div className="col-12">
                        <div className="form-group">
                          <div className="text-center">
                            <button
                              type="submit"
                              className="btn btn-primary btn-lg px-5"
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? (
                                <>
                                  <i className="fas fa-spinner fa-spin mr-2"></i>
                                  Creando Paciente...
                                </>
                              ) : (
                                <>
                                  <i className="fas fa-save mr-2"></i>
                                  Crear Paciente
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Base>
  );
};

export default Formulario;