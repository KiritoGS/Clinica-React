// src/components/Auth/Logout.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const [logoutState, setLogoutState] = useState('processing'); // processing, success, error
  const [countdown, setCountdown] = useState(3);
  const navigate = useNavigate();

  useEffect(() => {
    const performLogout = async () => {
      try {
        // Simular delay para mejor UX
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Limpiar todos los datos de autenticación
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userData');
        localStorage.removeItem('usuario');
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        
        // Limpiar cualquier otro dato sensible que puedas tener
        // localStorage.clear(); // Descomentar si quieres limpiar todo el localStorage

        // También limpiar sessionStorage si lo usas
        sessionStorage.clear();

        setLogoutState('success');

        // Iniciar countdown para redirección
        const countdownInterval = setInterval(() => {
          setCountdown(prev => {
            if (prev <= 1) {
              clearInterval(countdownInterval);
              // Redireccionar al login
              navigate('/', { replace: true });
              return 0;
            }
            return prev - 1;
          });
        }, 1000);

        // Cleanup del interval
        return () => clearInterval(countdownInterval);

      } catch (error) {
        console.error('Error durante el logout:', error);
        setLogoutState('error');
        
        // En caso de error, aún así redirigir después de 3 segundos
        setTimeout(() => {
          navigate('/', { replace: true });
        }, 3000);
      }
    };

    performLogout();
  }, [navigate]);

  const handleManualRedirect = () => {
    navigate('/', { replace: true });
  };

  const handleBackToDashboard = () => {
    // Solo permitir regresar si el logout falló
    if (logoutState === 'error') {
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="logout-container" style={styles.container}>
      <div className="logout-card" style={styles.card}>
        {logoutState === 'processing' && (
          <>
            <div style={styles.iconContainer}>
              <i className="fas fa-spinner fa-spin" style={styles.spinnerIcon}></i>
            </div>
            <h2 style={styles.title}>Cerrando sesión...</h2>
            <p style={styles.message}>
              Por favor espere mientras cerramos su sesión de forma segura.
            </p>
            <div style={styles.progressBar}>
              <div style={styles.progressFill}></div>
            </div>
          </>
        )}

        {logoutState === 'success' && (
          <>
            <div style={styles.iconContainer}>
              <i className="fas fa-check-circle" style={styles.successIcon}></i>
            </div>
            <h2 style={styles.title}>Sesión cerrada exitosamente</h2>
            <p style={styles.message}>
              Su sesión ha sido cerrada de forma segura. Gracias por usar el Sistema Clínico.
            </p>
            <div style={{
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  marginBottom: '20px'
}}>
  <button 
    onClick={handleManualRedirect}
    style={styles.primaryButton}
  >
    <i className="fas fa-sign-in-alt" style={{marginRight: '8px'}}></i>
    Ir al login ahora
  </button>
</div>
          </>
        )}

        {logoutState === 'error' && (
          <>
            <div style={styles.iconContainer}>
              <i className="fas fa-exclamation-triangle" style={styles.errorIcon}></i>
            </div>
            <h2 style={styles.title}>Error al cerrar sesión</h2>
            <p style={styles.message}>
              Hubo un problema al cerrar su sesión, pero sus datos han sido limpiados localmente.
            </p>
            <div style={styles.buttonContainer}>
              <button 
                onClick={handleManualRedirect}
                style={styles.primaryButton}
              >
                <i className="fas fa-sign-in-alt" style={{marginRight: '8px'}}></i>
                Ir al login
              </button>
              <button 
                onClick={handleBackToDashboard}
                style={styles.secondaryButton}
              >
                <i className="fas fa-arrow-left" style={{marginRight: '8px'}}></i>
                Volver al dashboard
              </button>
            </div>
          </>
        )}

        <div style={styles.securityInfo}>
          <div style={styles.securityItem}>
            <i className="fas fa-shield-alt" style={styles.securityIcon}></i>
            <span>Datos locales limpiados</span>
          </div>
          <div style={styles.securityItem}>
            <i className="fas fa-lock" style={styles.securityIcon}></i>
            <span>Sesión terminada</span>
          </div>
          <div style={styles.securityItem}>
            <i className="fas fa-trash-alt" style={styles.securityIcon}></i>
            <span>Cache eliminado</span>
          </div>
        </div>

        <div style={styles.footer}>
          <p style={styles.footerText}>
            Por su seguridad, cierre completamente el navegador si está en un equipo público.
          </p>
        </div>
      </div>
    </div>
  );
};

// Estilos del componente
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  card: {
    background: 'white',
    borderRadius: '15px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
    padding: '40px',
    width: '100%',
    maxWidth: '480px',
    textAlign: 'center'
  },
  iconContainer: {
    marginBottom: '20px'
  },
  spinnerIcon: {
    fontSize: '3rem',
    color: '#667eea'
  },
  successIcon: {
    fontSize: '3rem',
    color: '#48bb78'
  },
  errorIcon: {
    fontSize: '3rem',
    color: '#f56565'
  },
  title: {
    color: '#2d3748',
    marginBottom: '15px',
    fontSize: '1.8rem',
    fontWeight: '600'
  },
  message: {
    color: '#4a5568',
    marginBottom: '25px',
    fontSize: '1rem',
    lineHeight: '1.5'
  },
  progressBar: {
    width: '100%',
    height: '4px',
    background: '#e2e8f0',
    borderRadius: '2px',
    overflow: 'hidden',
    marginBottom: '20px'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea, #764ba2)',
    width: '100%',
    animation: 'pulse 1.5s ease-in-out infinite'
  },
  countdownContainer: {
    marginBottom: '20px'
  },
  countdownText: {
    color: '#718096',
    marginBottom: '20px',
    fontSize: '14px'
  },
  buttonContainer: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: '25px'
  },
  primaryButton: {
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  secondaryButton: {
    background: 'transparent',
    color: '#667eea',
    border: '2px solid #667eea',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  securityInfo: {
    display: 'flex',
    justifyContent: 'space-around',
    padding: '20px 0',
    borderTop: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0',
    marginBottom: '20px'
  },
  securityItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    color: '#718096'
  },
  securityIcon: {
    fontSize: '16px',
    color: '#48bb78'
  },
  footer: {
    textAlign: 'center'
  },
  footerText: {
    color: '#a0aec0',
    fontSize: '12px',
    margin: 0,
    lineHeight: '1.4'
  }
};

export default Logout;