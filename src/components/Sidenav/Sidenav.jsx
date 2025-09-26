import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Sidenav = ({ brandLogo = './assets/static/img/ito.svg' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [submenuPacientes, setSubmenuPacientes] = useState(false);
  const [activeItem, setActiveItem] = useState('');
  const [hoveredItem, setHoveredItem] = useState(null);

  const logoIto = '/src/assets/static/img/ito.png';
  
  // Debug
  console.log('🔍 submenuPacientes:', submenuPacientes);

  // Determinar el ítem activo basado en la ruta actual
  useEffect(() => {
    const path = location.pathname;
    
    if (path.includes('/home') || path === '/' || path.includes('/index')) {
      setActiveItem('inicio');
    } else if (path.includes('/pacientes')) {
      setActiveItem('ver-pacientes');
      setSubmenuPacientes(true);
    } else if (path.includes('/formulario')) {
      setActiveItem('agregar-paciente');
      setSubmenuPacientes(true);
    } else if (path.includes('/perfil')) {
      setActiveItem('perfil');
    } else if (path.includes('/ayuda')) {
      setActiveItem('ayuda');
    }
  }, [location.pathname]);

  const menuItems = [
    {
      id: 'inicio',
      label: 'Inicio',
      icon: 'fas fa-home',
      href: '/home',
    },
    {
      id: 'pacientes',
      label: 'Pacientes',
      icon: 'fas fa-list-ul',
      hasSubmenu: true,
      submenuItems: [
        {
          id: 'agregar-paciente',
          label: 'Agregar paciente',
          icon: 'fas fa-user-plus',
          href: '/formulario',
        },
        {
          id: 'ver-pacientes',
          label: 'Ver pacientes',
          icon: 'fas fa-database',
          href: '/pacientes',
        }
      ]
    },
    {
      id: 'perfil',
      label: 'Perfil',
      icon: 'fas fa-user-circle',
      href: '/perfil',
    },
    {
      id: 'logout',
      label: 'Cerrar sesión',
      icon: 'fas fa-sign-out-alt',
      href: '/logout',
      isLogout: false
    },
    {
      id: 'ayuda',
      label: 'Ayuda',
      icon: 'fas fa-question-circle',
      href: '/ayuda',
    }
  ];

  const togglePacientesSubmenu = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    console.log('🔄 Toggle: ', !submenuPacientes);
    setSubmenuPacientes(!submenuPacientes);
  };

  const handleNavClick = (item, e) => {
    if (e) e.preventDefault();
    
    if (item.hasSubmenu) {
      togglePacientesSubmenu(e);
    } else if (item.isLogout) {
      handleLogout(e);
    } else {
      setActiveItem(item.id);
      if (item.href) {
        navigate(item.href);
      }
    }
  };

  const handleSubmenuClick = (subItem, e) => {
    if (e) e.preventDefault();
    setActiveItem(subItem.id);
    setSubmenuPacientes(true);
    if (subItem.href) {
      navigate(subItem.href);
    }
  };

  const handleMouseEnter = (itemId) => {
    setHoveredItem(itemId);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  const handleLogout = (e) => {
    if (e) e.preventDefault();
    console.log('Cerrando sesión...');
  };

  const handleBrandClick = (e) => {
    if (e) e.preventDefault();
    navigate('/home');
  };

  return (
    <nav
      className="sidenav navbar navbar-vertical fixed-left navbar-expand-xs navbar-light bg-white"
      id="sidenav-main"
      style={{ minHeight: '100vh' }}
    >
      <div className="scrollbar-inner" style={{ height: '100%' }}>
        <div className="sidenav-header align-items-center">
          <a 
            className="navbar-brand" 
            href="/home"
            onClick={handleBrandClick}
          >
            <img
              src={logoIto}
              className="navbar-brand-img"
              alt="Logo IT Orizaba"
              style={{ maxHeight: '50px' }}
            />
          </a>
        </div>

        <div className="navbar-inner" style={{ flex: 1 }}>
          <div className="collapse navbar-collapse show" id="sidenav-collapse-main">
            <ul className="navbar-nav" style={{ width: '100%' }}>
              {menuItems.map((item) => {
                const isActive = activeItem === item.id;
                const isHovered = hoveredItem === item.id;
                const hasSubmenu = item.hasSubmenu;

                return (
                  <li key={item.id} className="nav-item" style={{ width: '100%' }}>
                    {/* Botón principal */}
                    <a
                      className="nav-link"
                      href={item.href || '#'}
                      onClick={(e) => handleNavClick(item, e)}
                      onMouseEnter={() => handleMouseEnter(item.id)}
                      onMouseLeave={handleMouseLeave}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        borderRadius: '8px',
                        margin: '4px 8px',
                        padding: '10px 15px',
                        borderLeft: '4px solid transparent',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        background: isActive 
                          ? 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' 
                          : isHovered 
                          ? 'linear-gradient(135deg, #2a5298 0%, #3a62a8 100%)'
                          : 'transparent',
                        color: isActive || isHovered ? '#ffffff' : '#6c757d',
                        borderLeftColor: isActive ? '#ffffff' : 'transparent',
                        transform: isActive || isHovered ? 'translateX(3px)' : 'none',
                        textDecoration: 'none',
                        width: 'calc(100% - 16px)'
                      }}
                    >
                      <i className={`${item.icon} ${isActive || isHovered ? 'text-white' : 'text-gray-500'} mr-3`}></i>
                      <span className={`nav-link-text ${isActive || isHovered ? 'text-white' : 'text-gray-600'} font-weight-medium`} style={{ flex: 1 }}>
                        {item.label}
                      </span>
                      {hasSubmenu && (
                        <i className={`fas fa-chevron-down ${isActive || isHovered ? 'text-white' : 'text-gray-500'} ${
                          submenuPacientes ? 'rotate-180' : ''
                        }`} style={{ 
                          transition: 'transform 0.3s ease',
                          fontSize: '0.8rem'
                        }}></i>
                      )}
                    </a>

                    {/* Submenu de Pacientes - CORREGIDO */}
                    {hasSubmenu && item.id === 'pacientes' && (
                      <div style={{
                        width: '100%',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease'
                      }}>
                        <div
                          style={{
                            maxHeight: submenuPacientes ? '200px' : '0',
                            opacity: submenuPacientes ? 1 : 0,
                            transition: 'max-height 0.3s ease, opacity 0.3s ease',
                            paddingLeft: '20px',
                            paddingRight: '8px'
                          }}
                        >
                          {submenuPacientes && item.submenuItems.map((subItem) => {
                            const isSubActive = activeItem === subItem.id;
                            
                            return (
                              <a 
                                key={subItem.id}
                                className="nav-link"
                                href={subItem.href}
                                onMouseEnter={() => handleMouseEnter(subItem.id)}
                                onMouseLeave={handleMouseLeave}
                                onClick={(e) => handleSubmenuClick(subItem, e)}
                                style={{
                                  display: 'block',
                                  fontSize: '0.9rem',
                                  borderLeft: '3px solid transparent',
                                  cursor: 'pointer',
                                  margin: '2px 0',
                                  transition: 'all 0.2s ease',
                                  padding: '8px 12px',
                                  borderRadius: '6px',
                                  background: isSubActive ? '#f0f8ff' : 'transparent',
                                  borderLeftColor: isSubActive ? '#1e3c72' : 'transparent',
                                  color: isSubActive ? '#1e3c72' : '#6c757d',
                                  fontWeight: isSubActive ? '600' : 'normal',
                                  textDecoration: 'none',
                                  width: '100%'
                                }}
                              >
                                <i className={`${subItem.icon} mr-2`} style={{ fontSize: '0.8rem' }}></i>
                                {subItem.label}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <hr className="my-3 border-gray-300" />

            <div className="px-3 py-2">
              <small className="text-gray-600 font-weight-bold">Sistema Médico</small>
              <br />
              <small className="text-gray-500">v1.0.0</small>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .sidenav {
          width: 250px;
        }
        
        .nav-link {
          white-space: nowrap;
        }
        
        .rotate-180 {
          transform: rotate(180deg);
        }
        
        .navbar-nav {
          flex-direction: column;
        }
        
        .nav-item {
          position: relative;
        }
        
        /* Asegurar que el submenu tenga espacio */
        .submenu-container {
          position: relative;
          z-index: 1;
        }
      `}</style>

      {/* Estilos globales para asegurar funcionamiento */}
      <style jsx global>{`
        #sidenav-main {
          position: fixed;
          left: 0;
          top: 0;
          height: 100vh;
          z-index: 1000;
        }
        
        #sidenav-main .navbar-nav {
          display: flex;
          flex-direction: column;
          width: 100%;
        }
        
        #sidenav-main .nav-item {
          width: 100%;
        }
        
        #sidenav-main .nav-link {
          display: flex !important;
          align-items: center;
          width: 100%;
        }
        
        /* Animación suave para el submenu */
        .submenu-enter {
          max-height: 0;
          opacity: 0;
        }
        
        .submenu-enter-active {
          max-height: 200px;
          opacity: 1;
          transition: max-height 0.3s ease, opacity 0.3s ease;
        }
        
        .submenu-exit {
          max-height: 200px;
          opacity: 1;
        }
        
        .submenu-exit-active {
          max-height: 0;
          opacity: 0;
          transition: max-height 0.3s ease, opacity 0.3s ease;
        }
      `}</style>
    </nav>
  );
};

export default Sidenav;