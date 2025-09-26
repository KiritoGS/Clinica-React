// src/components/Pacientes/Pacientes.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Base from '../Layout/base';

const Pacientes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [pacientes, setPacientes] = useState([]);
  const [filteredPacientes, setFilteredPacientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Breadcrumbs
  const breadcrumbs = [
    { label: 'Home', href: '/', icon: 'fas fa-home' },
    { label: 'Pacientes', href: '/pacientes' },
    { label: 'Lista de pacientes', active: true }
  ];

  // Fetch pacientes from API
  const fetchPacientes = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('https://medico-api-rnop.onrender.com/api/v1/users');
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      const result = await response.json();
      
      // Transformar datos de la API al formato que necesitamos
      if (result.data && Array.isArray(result.data)) {
        const pacientesTransformados = result.data.map((user, index) => ({
          id: (index + 1).toString().padStart(3, '0'), // 001, 002, etc.
          nombre: user.name || 'Sin nombre',
          apellidos: user.lastName || 'Sin apellidos',
          // Mantener datos originales por si se necesitan
          datosOriginales: user
        }));
        
        setPacientes(pacientesTransformados);
        setFilteredPacientes(pacientesTransformados);
      } else {
        throw new Error('Formato de datos inválido');
      }
      
    } catch (err) {
      console.error('Error fetching pacientes:', err);
      setError(err.message);
      // Datos de ejemplo en caso de error
      setPacientes([
        {
          id: '001',
          nombre: 'Santiago',
          apellidos: 'Hernández López'
        },
        {
          id: '002', 
          nombre: 'Emiliano',
          apellidos: 'García Torres'
        }
      ]);
      setFilteredPacientes([
        {
          id: '001',
          nombre: 'Santiago',
          apellidos: 'Hernández López'
        },
        {
          id: '002',
          nombre: 'Emiliano', 
          apellidos: 'García Torres'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Cargar pacientes al montar el componente
  useEffect(() => {
    fetchPacientes();
  }, []);

  // Filtrar pacientes basado en la búsqueda
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredPacientes(pacientes);
    } else {
      const filtered = pacientes.filter(paciente =>
        paciente.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        paciente.apellidos.toLowerCase().includes(searchQuery.toLowerCase()) ||
        paciente.id.includes(searchQuery)
      );
      setFilteredPacientes(filtered);
    }
  }, [searchQuery, pacientes]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(parseInt(e.target.value));
  };

  const handleDeletePaciente = async (pacienteId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este paciente?')) {
      try {
        // Encontrar el paciente para obtener el ID real de la API
        const paciente = pacientes.find(p => p.id === pacienteId);
        if (paciente && paciente.datosOriginales && paciente.datosOriginales._id) {
          const response = await fetch(`https://medico-api-rnop.onrender.com/api/v1/users/${paciente.datosOriginales._id}`, {
            method: 'DELETE'
          });

          if (response.ok) {
            // Actualizar la lista local después de eliminar
            setPacientes(pacientes.filter(p => p.id !== pacienteId));
          } else {
            throw new Error('Error al eliminar el paciente');
          }
        } else {
          // Si no hay datos de la API, eliminar solo localmente
          setPacientes(pacientes.filter(p => p.id !== pacienteId));
        }
      } catch (err) {
        console.error('Error deleting paciente:', err);
        alert('Error al eliminar el paciente. Por favor, intente nuevamente.');
      }
    }
  };

  const handleRefresh = () => {
    fetchPacientes();
  };

  return (
    <Base title="Lista de Pacientes">
      {/* Header */}
      <div className="header pb-6">
        <div className="container-fluid">
          <div className="header-body">
            <div className="row align-items-center py-4 text-right">
              <div className="col-lg-12 col-7">
                <h6 className="h2 text-black-50 d-inline-block mb-0">Pacientes</h6>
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
              <div className="col-xl-12 order-xl-1">
                <div className="card">
                  <div className="card-header">
                    <div className="row align-items-center mb-3">
                      <div className="col">
                        <h3 className="mb-0">Pacientes</h3>
                        {loading && (
                          <small className="text-muted">
                            <i className="fas fa-spinner fa-spin"></i> Cargando pacientes...
                          </small>
                        )}
                        {error && (
                          <small className="text-danger">
                            <i className="fas fa-exclamation-triangle"></i> {error}
                          </small>
                        )}
                      </div>
                      <div className="col text-right">
                        <button 
                          onClick={handleRefresh}
                          className="btn btn-sm btn-outline-secondary mr-2"
                          disabled={loading}
                        >
                          <i className={`fas fa-sync ${loading ? 'fa-spin' : ''}`}></i> Actualizar
                        </button>
                        <Link to="/formulario" className="btn btn-sm btn-primary">
                          <i className="fas fa-plus"></i> Agregar Nuevo Paciente
                        </Link>
                      </div>
                    </div>

                    {/* Fila con barra de búsqueda y selector */}
                    <div className="row">
                      {/* Barra de búsqueda */}
                      <div className="col-md-6 mb-2">
                        <div className="input-group input-group-alternative">
                          <div className="input-group-prepend">
                            <span className="input-group-text">
                              <i className="fas fa-search"></i>
                            </span>
                          </div>
                          <input 
                            className="form-control" 
                            placeholder="Buscar paciente..." 
                            type="text" 
                            value={searchQuery}
                            onChange={handleSearchChange}
                            disabled={loading}
                          />
                        </div>
                      </div>

                      {/* Selector de elementos por página */}
                      <div className="col-md-6 mb-2 text-right">
                        <div className="input-group input-group-alternative">
                          <div className="input-group-prepend">
                            <label className="input-group-text" htmlFor="itemsPorPagina">
                              Elementos por página
                            </label>
                          </div>
                          <select 
                            className="custom-select" 
                            id="itemsPorPagina" 
                            value={itemsPerPage}
                            onChange={handleItemsPerPageChange}
                            disabled={loading}
                          >
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="15">15</option>
                            <option value="20">20</option>
                            <option value="25">25</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="table-responsive">
                    {/* Loading state */}
                    {loading && (
                      <div className="text-center p-5">
                        <i className="fas fa-spinner fa-spin fa-2x text-primary"></i>
                        <p className="mt-2">Cargando pacientes...</p>
                      </div>
                    )}

                    {/* Table */}
                    {!loading && (
                      <>
                        <table className="table align-items-center table-flush">
                          <thead className="bg-gradient-lighter">
                            <tr>
                              <th scope="col">ID</th>
                              <th scope="col">Nombre</th>
                              <th scope="col">Apellidos</th>
                              <th scope="col">Opciones</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredPacientes.slice(0, itemsPerPage).map((paciente) => (
                              <tr key={paciente.id}>
                                <th scope="row">{paciente.id}</th>
                                <td>{paciente.nombre}</td>
                                <td>{paciente.apellidos}</td>
                                <td>
                                  <Link 
                                    to={`/expedientes/${paciente.id}`} 
                                    className="btn btn-sm btn"
                                    title="Ver expediente"
                                  >
                                    <i className="fas fa-folder text-success"></i>
                                  </Link>
                                  <button 
                                    className="btn btn-sm btn"
                                    onClick={() => handleDeletePaciente(paciente.id)}
                                    title="Eliminar paciente"
                                    disabled={loading}
                                  >
                                    <i className="fas fa-trash text-warning"></i>
                                  </button>
                                  <Link 
                                    to={`/formulario/${paciente.id}`} 
                                    className="btn btn-sm btn"
                                    title="Editar paciente"
                                  >
                                    <i className="fas fa-edit text-primary"></i>
                                  </Link>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>

                        {/* Mensaje si no hay resultados */}
                        {filteredPacientes.length === 0 && !loading && (
                          <div className="text-center p-4">
                            <p className="text-muted">No se encontraron pacientes</p>
                          </div>
                        )}

                        {/* Paginación */}
                        {filteredPacientes.length > itemsPerPage && (
                          <div className="card-footer py-4">
                            <div className="d-flex justify-content-between align-items-center">
                              <small className="text-muted">
                                Mostrando {Math.min(itemsPerPage, filteredPacientes.length)} de {filteredPacientes.length} pacientes
                              </small>
                              <nav aria-label="Paginación">
                                <ul className="pagination justify-content-end mb-0">
                                  <li className="page-item disabled">
                                    <span className="page-link">1</span>
                                  </li>
                                </ul>
                              </nav>
                            </div>
                          </div>
                        )}
                      </>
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

export default Pacientes;