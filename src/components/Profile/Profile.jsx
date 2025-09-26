// src/components/Profile/Profile.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Base from '../Layout/base';

const Profile = () => {
  const [user, setUser] = useState({
    username: 'Usuario',
    email: 'usuario@clinica.com',
    firstName: 'Nombre',
    lastName: 'Apellido',
    hospital: 'Hospital General de la Ciudad de México'
  });

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    firstName: '',
    lastName: '',
    hospital: ''
  });

  // Cargar datos del usuario al montar el componente
  useEffect(() => {
    // Intentar obtener datos del localStorage (simulando sesión)
    const savedUser = localStorage.getItem('usuario');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setFormData({
        username: userData.nombre || userData.username || 'Usuario',
        email: userData.email || 'usuario@clinica.com',
        firstName: userData.firstName || 'Nombre',
        lastName: userData.lastName || 'Apellido',
        hospital: userData.hospital || 'Hospital General de la Ciudad de México'
      });
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica para actualizar el perfil
    console.log('Datos actualizados:', formData);
    alert('Perfil actualizado correctamente');
  };

  const breadcrumbs = [
    { label: 'Home', href: '/', icon: 'fas fa-home' },
    { label: 'Perfil', active: true }
  ];

  return (
    <Base title="Perfil de Usuario">
      {/* Header con imagen de fondo */}
      <div 
        className="header pb-6 d-flex align-items-center" 
        style={{
          minHeight: '500px', 
          backgroundImage: 'url(/src/assets/static/img/bg.jpg)',
          backgroundSize: 'cover', 
          backgroundPosition: 'center top'
        }}
      >
        {/* Mask */}
        <span className="mask bg-gradient-default opacity-8"></span>
        
        {/* Header container */}
        <div className="container-fluid align-items-center">
          <div className="row">
            <div className="col-lg-7 col-md-10">
              <h1 className="display-2 text-white"> 
                ¡Hola Usuario{user.username}!
              </h1>
              <p className="text-white mt-0 mb-5">Esta es tu página de perfil.</p>
              <a href="#edit-profile" className="btn btn-neutral">Editar perfil</a>
            </div>
          </div>
        </div>
      </div>

      {/* Page content */}
      <div className="container-fluid mt--6">
        <div className="row">
          <div className="col-xl-4 order-xl-2">
            {/* Tarjeta de perfil */}
            <div className="card card-profile">
              <img 
                src="/assets/img/theme/img-1-1000x600.jpg" 
                alt="Cover" 
                className="card-img-top"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <div className="row justify-content-center">
                <div className="col-lg-3 order-lg-2">
                  <div className="card-profile-image">
                    <a href="#">
                      <img 
                        src="/src/assets/static/img/icon.png" 
                        className="rounded-circle"
                        alt="Avatar"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/150/007bff/ffffff?text=U';
                        }}
                        style={{
                          width: '140px',
                          height: '140px',
                          objectFit: 'cover',
                          border: '5px solid #fff',
                          marginTop: '-70px'
                        }}
                      />
                    </a>
                  </div>
                </div>
              </div>  
              
              <div className="card-body pt-0">
                <div className="text-center mt-4">
                  <h5 className="h3">
                    {user.username}
                  </h5>
                  <div className="h5 font-weight-300">
                    {user.email}
                  </div>
                  <div className="h5 font-weight-300 mt-2">
                    <i className="fas fa-hospital mr-2"></i>
                    {user.hospital}
                  </div>
                  
                  {/* Estadísticas rápidas */}
                  <div className="row mt-4">
                    <div className="col-6">
                      <div className="text-center">
                        <h4 className="mb-0">25</h4>
                        <small className="text-muted">Pacientes</small>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center">
                        <h4 className="mb-0">12</h4>
                        <small className="text-muted">Consultas</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xl-8 order-xl-1">
            {/* Formulario de edición */}
            <div className="card">
              <div className="card-header">
                <div className="row align-items-center">
                  <div className="col-8">
                    <h3 className="mb-0">Editar perfil</h3>
                  </div>
                  <div className="col-4 text-right">
                    <button className="btn btn-sm btn-primary">
                      <i className="fas fa-cog mr-1"></i>
                      Configuración
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <h6 className="heading-small text-muted mb-4">Información de usuario</h6>
                  
                  <div className="pl-lg-4">
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="input-username">
                            Nombre de usuario
                          </label>
                          <input 
                            type="text" 
                            id="input-username" 
                            name="username"
                            className="form-control" 
                            placeholder="Username" 
                            value={formData.username}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="input-email">
                            Correo electrónico
                          </label>
                          <input 
                            type="email" 
                            id="input-email" 
                            name="email"
                            className="form-control" 
                            placeholder="correo@ejemplo.com"
                            value={formData.email}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="input-first-name">
                            Nombre
                          </label>
                          <input 
                            type="text" 
                            id="input-first-name" 
                            name="firstName"
                            className="form-control" 
                            placeholder="First name" 
                            value={formData.firstName}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="input-last-name">
                            Apellido
                          </label>
                          <input 
                            type="text" 
                            id="input-last-name" 
                            name="lastName"
                            className="form-control" 
                            placeholder="Last name" 
                            value={formData.lastName}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-lg-12">
                        <div className="form-group">
                          <label className="form-control-label" htmlFor="input-hospital">
                            Hospital/Institución
                          </label>
                          <input 
                            type="text" 
                            id="input-hospital" 
                            name="hospital"
                            className="form-control" 
                            placeholder="Hospital" 
                            value={formData.hospital}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </div>

                    <hr className="my-4" />
                    
                    {/* Botones de acción */}
                    <div className="row">
                      <div className="col-12 text-right">
                        <button type="button" className="btn btn-secondary mr-2">
                          Cancelar
                        </button>
                        <button type="submit" className="btn btn-primary">
                          <i className="fas fa-save mr-1"></i>
                          Guardar cambios
                        </button>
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

export default Profile;