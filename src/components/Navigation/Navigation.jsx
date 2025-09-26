import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Navigation = ({ username = "Usuario" }) => {
  const [searchVisible, setSearchVisible] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Colores del gradient
  const gradientBackground = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
  const hoverBackground = 'linear-gradient(135deg, #2a5298 0%, #3a62a8 100%)';

  // Manejar clic fuera del dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Manejar cambios de pantalla completa
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  // Alternar pantalla completa
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      const element = document.documentElement;
      if (element.requestFullscreen) {
        element.requestFullscreen();
      } else if (element.mozRequestFullScreen) {
        element.mozRequestFullScreen();
      } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen();
      } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    }
  };

  // Manejar búsqueda
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Búsqueda:', searchQuery);
      // Aquí puedes implementar la lógica de búsqueda
      // navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Alternar menú lateral
  const handleSidenavToggle = () => {
    document.body.classList.toggle('g-sidenav-pinned');
  };

  // Navegar al perfil
  const handleProfileClick = () => {
    setDropdownOpen(false);
    console.log('Navegando al perfil...');
    navigate('/perfil');
  };

  // Cerrar sesión
  const handleLogout = () => {
    setDropdownOpen(false);
    console.log('Cerrando sesión...');
    
    // Limpiar datos de sesión si es necesario
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    sessionStorage.removeItem('sessionData');
    
    // Redirigir a la página de login
    navigate('/logout');
  };

  // Manejar tecla Enter en elementos clickeables
  const handleKeyPress = (e, callback) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      callback();
    }
  };

  return (
    <nav 
      className="navbar navbar-top navbar-expand navbar-dark border-bottom"
      style={{
        background: gradientBackground,
        boxShadow: '0 2px 20px rgba(30, 60, 114, 0.3)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1) !important'
      }}
    >
      <div className="container-fluid">
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          {/* Formulario de búsqueda */}
          <form 
            className={`navbar-search navbar-search-light form-inline mr-sm-3 ${searchVisible ? 'show' : ''}`}
            id="navbar-search-main"
            onSubmit={handleSearchSubmit}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '25px',
              padding: '5px'
            }}
          >
            <div className="form-group mb-0">
              <div className="input-group input-group-alternative input-group-merge border-0">
                <div className="input-group-prepend">
                  <span className="input-group-text border-0" style={{
                    background: 'transparent',
                    color: 'black'
                  }}>
                    <i className="fas fa-search"></i>
                  </span>
                </div>
                <input
                  className="form-control border-0 text-black-50"
                  placeholder="Buscar aquí..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearchSubmit(e)}
                  style={{
                    background: 'transparent',
                    color: 'black',
                    borderRadius: '25px'
                  }}
                />
              </div>
            </div>
            <button
              type="button"
              className="close"
              onClick={() => {
                setSearchVisible(false);
                setSearchQuery('');
              }}
              aria-label="Close"
              style={{ color: 'black' }}
            >
              <span aria-hidden="true">×</span>
            </button>
          </form>

          {/* Navegación izquierda */}
          <ul className="navbar-nav align-items-center ml-md-auto">
            {/* Toggle del menú lateral (visible solo en móviles) */}
            <li className="nav-item d-xl-none">
              <div
                className="pr-3 sidenav-toggler sidenav-toggler-light"
                onClick={handleSidenavToggle}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => handleKeyPress(e, handleSidenavToggle)}
                aria-label="Alternar menú lateral"
                style={{
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                }}
              >
                <div className="sidenav-toggler-inner">
                  <i className="sidenav-toggler-line bg-white"></i>
                  <i className="sidenav-toggler-line bg-white"></i>
                  <i className="sidenav-toggler-line bg-white"></i>
                </div>
              </div>
            </li>
            
            {/* Botón de búsqueda (visible solo en móviles) */}
            <li className="nav-item d-sm-none">
              <button
                className="nav-link btn-link d-flex align-items-center justify-content-center"
                onClick={() => setSearchVisible(!searchVisible)}
                type="button"
                aria-label="Alternar búsqueda"
                style={{
                  width: '40px',
                  height: '40px',
                  border: 'none',
                  background: 'transparent',
                  borderRadius: '50%',
                  transition: 'all 0.3s ease',
                  color: '#ffffff'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                }}
              >
                <i className="ni ni-zoom-split-in"></i>
              </button>
            </li>
          </ul>

          {/* Navegación derecha */}
          <ul className="navbar-nav align-items-center ml-auto ml-md-0">
            {/* Botón de pantalla completa */}
            <li className="nav-item">
              <button
                className="nav-link btn-link d-flex align-items-center justify-content-center"
                onClick={toggleFullscreen}
                title={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
                type="button"
                aria-label={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
                style={{
                  width: '40px',
                  height: '40px',
                  border: 'none',
                  background: 'transparent',
                  borderRadius: '50%',
                  transition: 'all 0.3s ease',
                  color: '#ffffff'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.target.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'scale(1)';
                }}
                onKeyPress={(e) => handleKeyPress(e, toggleFullscreen)}
              >
                <i className={`fas ${
                  isFullscreen ? 'fa-compress' : 'fa-expand'
                }`} style={{ fontSize: '1.1rem' }}></i>
              </button>
            </li>

            {/* Menú de usuario */}
            <li className="nav-item dropdown" ref={dropdownRef}>
              <button
                className="nav-link btn-link d-flex align-items-center"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                type="button"
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
                aria-label="Menú de usuario"
                style={{
                  border: 'none',
                  background: dropdownOpen ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                  borderRadius: '25px',
                  padding: '6px 15px',
                  transition: 'all 0.3s ease',
                  gap: '10px',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
                onMouseEnter={(e) => {
                  if (!dropdownOpen) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!dropdownOpen) {
                    e.target.style.background = 'transparent';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }
                }}
                onKeyPress={(e) => handleKeyPress(e, () => setDropdownOpen(!dropdownOpen))}
              >
                <span 
                  className="avatar avatar-sm rounded-circle d-flex align-items-center justify-content-center"
                  style={{ 
                    width: '36px', 
                    height: '36px',
                    minWidth: '36px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    border: '2px solid rgba(255, 255, 255, 0.3)'
                  }}
                >
                  <i className="fas fa-user" style={{ fontSize: '1rem', color: '#ffffff' }}></i>
                </span>
                <div className="media-body ml-2 d-none d-lg-block">
                  <span className="mb-0 text-sm font-weight-bold" style={{ color: '#ffffff' }}>
                    {username}
                  </span>
                </div>
                <i className={`fas fa-chevron-${dropdownOpen ? 'up' : 'down'}`} 
                   style={{ fontSize: '0.8rem', color: '#ffffff' }}></i>
              </button>
              
              {/* Dropdown menu */}
              {dropdownOpen && (
                <div className="dropdown-menu dropdown-menu-right show shadow-lg" 
                     style={{
                       border: 'none',
                       borderRadius: '12px',
                       minWidth: '220px',
                       marginTop: '10px',
                       padding: '8px 0',
                       background: '#ffffff',
                       boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                       border: '1px solid rgba(30, 60, 114, 0.1)'
                     }}>
                  {/* Encabezado del dropdown */}
                  <div className="dropdown-header noti-title" style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                    margin: '-8px -8px 8px -8px',
                    borderTopLeftRadius: '12px',
                    borderTopRightRadius: '12px',
                    padding: '15px 20px'
                  }}>
                    <h6 className="text-overflow m-0 font-weight-bold" style={{ color: '#1e3c72' }}>
                      ¡Bienvenido!
                    </h6>
                    <small className="text-muted">{username}</small>
                  </div>
                  
                  <div className="dropdown-divider"></div>
                  
                  {/* Opción: Mi perfil */}
                  <button 
                    className="dropdown-item d-flex align-items-center"
                    onClick={handleProfileClick}
                    type="button"
                    style={{ 
                      padding: '12px 20px',
                      transition: 'all 0.2s ease',
                      border: 'none',
                      background: 'transparent',
                      width: '100%',
                      textAlign: 'left',
                      borderRadius: '8px',
                      margin: '2px 8px',
                      width: 'calc(100% - 16px)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#f0f8ff';
                      e.target.style.color = '#1e3c72';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '';
                    }}
                    onKeyPress={(e) => handleKeyPress(e, handleProfileClick)}
                  >
                    <i className="fas fa-user mr-3" style={{ 
                      width: '20px', 
                      color: '#1e3c72',
                      fontSize: '1.1rem'
                    }}></i>
                    <span className="font-weight-medium">Mi perfil</span>
                  </button>
                  
                  {/* Opción: Configuración */}
                  <button 
                    className="dropdown-item d-flex align-items-center"
                    onClick={() => {
                      setDropdownOpen(false);
                      navigate('/configuracion');
                    }}
                    type="button"
                    style={{ 
                      padding: '12px 20px',
                      transition: 'all 0.2s ease',
                      border: 'none',
                      background: 'transparent',
                      width: '100%',
                      textAlign: 'left',
                      borderRadius: '8px',
                      margin: '2px 8px',
                      width: 'calc(100% - 16px)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#f0f8ff';
                      e.target.style.color = '#1e3c72';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '';
                    }}
                    onKeyPress={(e) => handleKeyPress(e, () => {
                      setDropdownOpen(false);
                      navigate('/configuracion');
                    })}
                  >
                    <i className="fa-solid fa-gear mr-3" style={{ 
                      width: '20px', 
                      color: '#1e3c72',
                      fontSize: '1.1rem'
                    }}></i>
                    <span className="font-weight-medium">Configuración</span>
                  </button>
                  
                  <div className="dropdown-divider"></div>
                  
                  {/* Opción: Cerrar sesión */}
                  <button 
                    className="dropdown-item d-flex align-items-center"
                    onClick={handleLogout}
                    type="button"
                    style={{ 
                      padding: '12px 20px',
                      transition: 'all 0.2s ease',
                      border: 'none',
                      background: 'transparent',
                      width: '100%',
                      textAlign: 'left',
                      borderRadius: '8px',
                      margin: '2px 8px',
                      width: 'calc(100% - 16px)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#fff5f5';
                      e.target.style.color = '#e53e3e';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '';
                    }}
                    onKeyPress={(e) => handleKeyPress(e, handleLogout)}
                  >
                    <i className="fa-solid fa-arrow-right-from-bracket mr-3" style={{ 
                      width: '20px', 
                      color: '#e53e3e',
                      fontSize: '1.1rem'
                    }}></i>
                    <span className="font-weight-medium">Cerrar sesión</span>
                  </button>
                </div>
              )}
            </li>
          </ul>
        </div>
      </div>

      {/* Estilos adicionales */}
      <style jsx>{`
        .navbar-search.show {
          animation: slideIn 0.3s ease;
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .dropdown-menu {
          animation: fadeInUp 0.2s ease;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Placeholder color para el input de búsqueda */
  .form-control::placeholder {
    color: #000000 !important; /* Cambiado a negro */
  }
  
  .form-control:-ms-input-placeholder {
    color: #000000 !important; /* Cambiado a negro */
  }
  
  .form-control::-ms-input-placeholder {
    color: #000000 !important; /* Cambiado a negro */
  }
      `}</style>
    </nav>
  );
};

export default Navigation;