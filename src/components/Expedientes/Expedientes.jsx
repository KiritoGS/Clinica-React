// src/components/Expediente/ExpedientePaciente.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Base from '../Layout/base';

const ExpedientePaciente = () => {
  const { id } = useParams(); // Este es el ID que viene de la URL (/expedientes/:id)
  const [paciente, setPaciente] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeSection, setActiveSection] = useState('perfil');

  // Breadcrumbs
  const breadcrumbs = [
    { label: 'Home', href: '/', icon: 'fas fa-home' },
    { label: 'Pacientes', href: '/pacientes' },
    { label: 'Expediente', active: true }
  ];

  // Función para obtener datos del paciente desde la API usando el ID real
  const fetchPaciente = async (pacienteId) => {
    try {
      setLoading(true);
      setError(null);
      
      // Primero obtener la lista de pacientes para encontrar el ID real
      const responseList = await fetch('https://medico-api-rnop.onrender.com/api/v1/users');
      
      if (!responseList.ok) {
        throw new Error(`Error ${responseList.status}: ${responseList.statusText}`);
      }
      
      const resultList = await responseList.json();
      
      if (resultList.data && Array.isArray(resultList.data)) {
        // Encontrar el paciente por el ID que viene de la URL
        // El ID en la tabla es el índice + 1 (001, 002, etc.)
        const index = parseInt(pacienteId) - 1;
        
        if (index >= 0 && index < resultList.data.length) {
          const pacienteReal = resultList.data[index];
          
          // Ahora obtener los datos completos del paciente usando su ID real
          const response = await fetch(`https://medico-api-rnop.onrender.com/api/v1/users/${pacienteReal._id}`);
          
          if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
          }
          
          const result = await response.json();
          
          if (result.error) {
            throw new Error(result.message);
          }
          
          setPaciente(result.data);
        } else {
          throw new Error('Paciente no encontrado');
        }
      } else {
        throw new Error('Formato de datos inválido');
      }
      
    } catch (err) {
      console.error('Error fetching paciente:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchPaciente(id);
    }
  }, [id]);

  // Función para formatear la fecha
  const formatFecha = (fecha) => {
    if (!fecha) return 'No disponible';
    return new Date(fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Función para formatear el género
  const formatGenero = (genero) => {
    const generos = {
      'M': 'Masculino',
      'F': 'Femenino',
      'O': 'Otro'
    };
    return generos[genero] || genero;
  };

  // Función para calcular IMC
  const calcularIMC = (peso, talla) => {
    if (!peso || !talla || talla === 0) return null;
    const tallaMetros = talla / 100;
    return (peso / (tallaMetros * tallaMetros)).toFixed(1);
  };

  // Función para clasificar IMC
  const clasificarIMC = (imc) => {
    if (!imc) return '';
    if (imc < 18.5) return 'Bajo peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Sobrepeso';
    return 'Obesidad';
  };

  // Botones de navegación
  const botones = [
    { id: 'perfil', icono: 'fas fa-user', texto: 'Perfil' },
    { id: 'diagnosticos', icono: 'fas fa-stethoscope', texto: 'Diagnósticos' },
    { id: 'sintomas', icono: 'fas fa-check-square', texto: 'Síntomas' },
    { id: 'medicamentos', icono: 'fas fa-pills', texto: 'Medicamentos' },
    { id: 'procedimientos', icono: 'fas fa-clipboard-list', texto: 'Procedimientos' }
  ];

  if (loading) {
    return (
      <Base title="Cargando Expediente">
        <div className="container-fluid mt-4">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="card shadow-sm">
                <div className="card-body text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="sr-only">Cargando...</span>
                  </div>
                  <p className="mt-3 text-muted">Cargando expediente del paciente...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Base>
    );
  }

  if (error) {
    return (
      <Base title="Error">
        <div className="container-fluid mt-4">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="card shadow-sm border-danger">
                <div className="card-body text-center py-5">
                  <i className="fas fa-exclamation-triangle fa-3x text-danger mb-3"></i>
                  <h5 className="text-danger">Error al cargar el expediente</h5>
                  <p className="text-muted">{error}</p>
                  <div className="mt-3">
                    <button 
                      className="btn btn-primary mr-2"
                      onClick={() => fetchPaciente(id)}
                    >
                      <i className="fas fa-redo mr-2"></i>
                      Reintentar
                    </button>
                    <Link to="/pacientes" className="btn btn-secondary">
                      <i className="fas fa-arrow-left mr-2"></i>
                      Volver a Pacientes
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Base>
    );
  }

  if (!paciente) {
    return (
      <Base title="Paciente No Encontrado">
        <div className="container-fluid mt-4">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="card shadow-sm">
                <div className="card-body text-center py-5">
                  <i className="fas fa-user-slash fa-3x text-muted mb-3"></i>
                  <h5>No se encontró el paciente</h5>
                  <p className="text-muted">El expediente solicitado no existe o no está disponible.</p>
                  <Link to="/pacientes" className="btn btn-primary mt-3">
                    <i className="fas fa-arrow-left mr-2"></i>
                    Volver a la lista de pacientes
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Base>
    );
  }

  const imc = calcularIMC(paciente.weight, paciente.size);
  const clasificacionIMC = clasificarIMC(imc);

  return (
    <Base title={`Expediente - ${paciente.name} ${paciente.lastName}`}>
      {/* Header */}
      <div className="header pb-6">
        <div className="container-fluid">
          <div className="header-body">
            <div className="row align-items-center py-4">
              <div className="col-lg-12 col-7">
                <h6 className="h2 text-black-50 d-inline-block mb-0">Expediente</h6>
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
                          <Link to={item.href}>
                            {item.icon && <i className={item.icon}></i>}
                            {!item.icon && item.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </div>

            <div className="row">
              <div className="col-xl-12">
                <div className="card">
                  <div className="card-header">
                    <div className="row align-items-center">
                      <div className="col">
                        <h2 className="mb-0">{paciente.name} {paciente.lastName}</h2>
                        <small className="text-muted">Número de control: {paciente.controlNumber || 'No disponible'}</small>
                      </div>
                      <div className="col text-right">
                        <Link to="/pacientes" className="btn btn-sm btn-secondary">
                          <i className="fas fa-arrow-left mr-2"></i>
                          Volver a Pacientes
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Navegación con botones */}
                  <div className="card-body pt-0">
                    <div className="carousel-wrapper mb-4">
                      <div className="carousel-track" style={{ display: 'flex', gap: '15px', overflowX: 'auto', padding: '10px' }}>
                        {botones.map((boton) => (
                          <div key={boton.id} className="button-container">
                            <button
                              type="button"
                              className={`btn ${activeSection === boton.id ? 'btn-primary' : 'btn-outline-primary'}`}
                              onClick={() => setActiveSection(boton.id)}
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '10px 15px',
                                minWidth: '100px',
                                whiteSpace: 'nowrap'
                              }}
                            >
                              <i className={`${boton.icono} mb-1`} style={{ fontSize: '1.2rem' }}></i>
                              <span style={{ fontSize: '0.8rem' }}>{boton.texto}</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sección de Perfil */}
                    {activeSection === 'perfil' && (
                      <div 
                        className="container-fluid"
                        style={{
                          backgroundImage: 'url("https://png.pngtree.com/thumb_back/fh260/background/20210716/pngtree-heartbeat-electrocardiogram-biochemistry-aerobic-health-care-light-effect-abstract-geometric-health-image_743372.jpg")',
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat',
                          borderRadius: '8px'
                        }}
                      >
                        <div className="row justify-content-center">
                          <div className="col-xl-8 col-lg-10">
                            <div className="card bg-default mt-5 text-white border-0">
                              <div className="card-body text-center">
                                {/* Ícono */}
                                <div className="icon icon-shape bg-gradient-cyan text-white rounded-circle shadow mb-3 mx-auto" style={{ width: '80px', height: '80px' }}>
                                  <i className="fas fa-user-circle fa-2x"></i>
                                </div>

                                {/* Información del paciente desde la API */}
                                <h3 className="text-info mb-3">{paciente.name} {paciente.lastName}</h3>
                                
                                <div className="row text-left">
                                  <div className="col-md-6">
                                    <p className="mb-2">
                                      <strong>Número de control:</strong><br/>
                                      <span className="text-info">{paciente.controlNumber || 'No disponible'}</span>
                                    </p>
                                    <p className="mb-2">
                                      <strong>Edad:</strong><br/>
                                      <span className="text-info">{paciente.age || 'No disponible'} años</span>
                                    </p>
                                    <p className="mb-2">
                                      <strong>Fecha de nacimiento:</strong><br/>
                                      <span className="text-info">{formatFecha(paciente.birthDate)}</span>
                                    </p>
                                    <p className="mb-2">
                                      <strong>Sexo:</strong><br/>
                                      <span className="text-info">{formatGenero(paciente.gender)}</span>
                                    </p>
                                  </div>
                                  <div className="col-md-6">
                                    <p className="mb-2">
                                      <strong>Peso:</strong><br/>
                                      <span className="text-info">{paciente.weight ? `${paciente.weight} kg` : 'No disponible'}</span>
                                    </p>
                                    <p className="mb-2">
                                      <strong>Talla:</strong><br/>
                                      <span className="text-info">{paciente.size ? `${paciente.size} cm` : 'No disponible'}</span>
                                    </p>
                                    {imc && (
                                      <p className="mb-2">
                                        <strong>IMC:</strong><br/>
                                        <span className="text-info">{imc} ({clasificacionIMC})</span>
                                      </p>
                                    )}
                                    <p className="mb-2">
                                      <strong>Email:</strong><br/>
                                      <span className="text-info">{paciente.email || 'No disponible'}</span>
                                    </p>
                                  </div>
                                </div>

                                <div className="mt-4 pt-3 border-top">
                                  <p className="mb-1">
                                    <strong>Estado:</strong>{' '}
                                    <span className={`badge ${paciente.isActive ? 'badge-success' : 'badge-danger'}`}>
                                      {paciente.isActive ? 'Activo' : 'Inactivo'}
                                    </span>
                                  </p>
                                  <small className="text-muted">
                                    <strong>Última actualización:</strong> {formatFecha(paciente.updatedAt)} | {' '}
                                    <strong>Fecha de creación:</strong> {formatFecha(paciente.createdAt)}
                                  </small>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Otras secciones */}
                    {activeSection !== 'perfil' && (
                      <div className="container-fluid mt-4">
                        <div className="row">
                          <div className="col-xl-12">
                            <div className="card">
                              <div className="card-header">
                                <h4 className="mb-0 text-capitalize">{activeSection}</h4>
                              </div>
                              <div className="card-body text-center py-5">
                                <i className="fas fa-tools fa-3x text-muted mb-3"></i>
                                <h5 className="text-muted">Módulo en desarrollo</h5>
                                <p className="text-muted">
                                  La sección de {activeSection} está actualmente en desarrollo y estará disponible pronto.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Base>
  );
};

export default ExpedientePaciente;