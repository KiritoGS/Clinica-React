// src/components/Auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  // Datos de usuarios simulados
  const usuariosSimulados = [
    { email: 'doctor@clinica.com', password: 'doctor123', nombre: 'Dr. Juan Pérez', rol: 'Médico' },
    { email: 'admin@clinica.com', password: 'admin123', nombre: 'Administrador', rol: 'Administrador' },
    { email: 'enfermera@clinica.com', password: 'enfermera123', nombre: 'Enf. María García', rol: 'Enfermera' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error del campo cuando el usuario escribe
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El formato del email no es válido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es obligatoria';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simular delay de autenticación
    setTimeout(() => {
      // Buscar usuario en datos simulados
      const usuario = usuariosSimulados.find(
        user => user.email === formData.email && user.password === formData.password
      );

      if (usuario) {
        // Simular éxito de login
        console.log('Login exitoso:', usuario);
        
        // Guardar datos en localStorage para la autenticación
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userData', JSON.stringify(usuario));
        localStorage.setItem('usuario', JSON.stringify(usuario)); // Mantener compatibilidad
        
        // Redirigir al componente Index (dashboard principal)
        navigate('/Home', { replace: true });
      } else {
        setErrors({ 
          general: 'Credenciales incorrectas. Intente nuevamente.' 
        });
      }
      
      setIsLoading(false);
    }, 1500);
  };

  const handleDemoLogin = (tipo) => {
    let demoUser;
    
    switch(tipo) {
      case 'doctor':
        demoUser = usuariosSimulados[0];
        break;
      case 'admin':
        demoUser = usuariosSimulados[1];
        break;
      case 'enfermera':
        demoUser = usuariosSimulados[2];
        break;
      default:
        demoUser = usuariosSimulados[0];
    }

    setFormData({
      email: demoUser.email,
      password: demoUser.password
    });
  };

  const handleDemoLoginDirect = (tipo) => {
    let demoUser;
    
    switch(tipo) {
      case 'doctor':
        demoUser = usuariosSimulados[0];
        break;
      case 'admin':
        demoUser = usuariosSimulados[1];
        break;
      case 'enfermera':
        demoUser = usuariosSimulados[2];
        break;
      default:
        demoUser = usuariosSimulados[0];
    }

    setIsLoading(true);
    
    setTimeout(() => {
      // Guardar datos en localStorage
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userData', JSON.stringify(demoUser));
      localStorage.setItem('usuario', JSON.stringify(demoUser));
      
      // Redirigir directamente al Index
      navigate('/', { replace: true });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="login-container" style={styles.container}>
      <div className="login-card" style={styles.card}>
        {/* Header del Login */}
        <div className="login-header" style={styles.header}>
          <div className="logo" style={styles.logoOnly}>
  <img 
    src="/src/assets/static/img/ito.png" 
    alt="Logo de la Escuela"
    style={styles.logoImageLarge}
  />
  <h1 style={styles.title}>Sistema Clínico Escolar</h1>
  <p style={styles.subtitle}>Instituto Tecnológico de Orizaba</p>
</div>
          <p style={styles.subtitle}>Ingrese a su cuenta</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="login-form" style={styles.form}>
          {errors.general && (
            <div className="alert alert-danger" style={styles.alert}>
              <i className="fas fa-exclamation-triangle"></i> {errors.general}
            </div>
          )}

          {/* Campo Email */}
          <div className="form-group" style={styles.formGroup}>
            <label htmlFor="email" style={styles.label}>
              <i className="fas fa-envelope" style={styles.labelIcon}></i>
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="usuario@clinica.com"
              value={formData.email}
              onChange={handleChange}
              style={{
                ...styles.input,
                ...(errors.email ? { borderColor: '#e53e3e' } : {})
              }}
            />
            {errors.email && (
              <div className="invalid-feedback" style={styles.error}>
                {errors.email}
              </div>
            )}
          </div>

          {/* Campo Contraseña */}
          <div className="form-group" style={styles.formGroup}>
            <label htmlFor="password" style={styles.label}>
              <i className="fas fa-lock" style={styles.labelIcon}></i>
              Contraseña
            </label>
            <div style={styles.passwordContainer}>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                placeholder="Ingrese su contraseña"
                value={formData.password}
                onChange={handleChange}
                style={{
                  ...styles.input,
                  paddingRight: '45px',
                  ...(errors.password ? { borderColor: '#e53e3e' } : {})
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.passwordToggle}
                tabIndex={-1}
              >
                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
            {errors.password && (
              <div className="invalid-feedback" style={styles.error}>
                {errors.password}
              </div>
            )}
          </div>

          {/* Recordar contraseña */}
          <div style={styles.rememberContainer}>
            <label style={styles.rememberLabel}>
              <input type="checkbox" style={styles.checkbox} />
              Recordar sesión
            </label>
            <a href="#!" style={styles.forgotLink}>¿Olvidó su contraseña?</a>
          </div>

          {/* Botón de Login */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              ...styles.submitButton,
              ...(isLoading ? styles.submitButtonLoading : {}),
              ...(isLoading ? {} : { ':hover': { transform: 'translateY(-2px)' } })
            }}
          >
            {isLoading ? (
              <>
                <i className="fas fa-spinner fa-spin" style={{marginRight: '10px'}}></i>
                Iniciando sesión...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt" style={{marginRight: '10px'}}></i>
                Iniciar Sesión
              </>
            )}
          </button>
        </form>

        {/* Demos rápidos */}
        <div className="demo-logins" style={styles.demoContainer}>
          <p style={styles.demoTitle}>Accesos de demostración:</p>
          <div style={styles.demoButtons}>
            <button 
              onClick={() => handleDemoLogin('doctor')}
              style={styles.demoButton}
              title="Llena el formulario con credenciales de doctor"
            >
              <i className="fas fa-user-md"></i> Doctor
            </button>
            <button 
              onClick={() => handleDemoLogin('admin')}
              style={styles.demoButton}
              title="Llena el formulario con credenciales de admin"
            >
              <i className="fas fa-cog"></i> Admin
            </button>
            <button 
              onClick={() => handleDemoLogin('enfermera')}
              style={styles.demoButton}
              title="Llena el formulario con credenciales de enfermera"
            >
              <i className="fas fa-user-nurse"></i> Enfermera
            </button>
          </div>
          <div style={{ marginTop: '10px', textAlign: 'center' }}>
            <small style={{ color: '#718096', fontSize: '12px' }}>
              O haga clic aquí para acceso directo:
            </small>
          </div>
          <div style={styles.demoButtons}>
            <button 
              onClick={() => handleDemoLoginDirect('doctor')}
              style={{...styles.demoButton, background: '#48bb78', color: 'white'}}
              disabled={isLoading}
            >
              <i className="fas fa-bolt"></i> Entrar como Doctor
            </button>
            <button 
              onClick={() => handleDemoLoginDirect('admin')}
              style={{...styles.demoButton, background: '#ed8936', color: 'white'}}
              disabled={isLoading}
            >
              <i className="fas fa-bolt"></i> Entrar como Admin
            </button>
          </div>
        </div>

        {/* Información de credenciales */}
        <div style={styles.credentialsInfo}>
          <details style={styles.credentialsDetails}>
            <summary style={styles.credentialsSummary}>Ver credenciales de prueba</summary>
            <div style={styles.credentialsList}>
              <div><strong>Doctor:</strong> doctor@clinica.com / doctor123</div>
              <div><strong>Admin:</strong> admin@clinica.com / admin123</div>
              <div><strong>Enfermera:</strong> enfermera@clinica.com / enfermera123</div>
            </div>
          </details>
        </div>

        {/* Footer */}
        <div className="login-footer" style={styles.footer}>
          <p style={styles.footerText}>
            &copy; 2024 Sistema Clínico. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  );
};

// Estilos en línea para evitar dependencias de CSS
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
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    padding: '40px',
    width: '100%',
    maxWidth: '420px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '15px'
  },
  logoIcon: {
    fontSize: '2.5rem',
    color: '#667eea',
    marginRight: '15px'
  },
  logoImageLarge: {
  height: '40px',
  width: 'auto',
  marginBottom: '15px',
  objectFit: 'contain'
},
  title: {
    color: '#2d3748',
    margin: 0,
    fontSize: '1.8rem',
    fontWeight: '600'
  },
  subtitle: {
    color: '#718096',
    margin: 0,
    fontSize: '1rem'
  },
  form: {
    marginBottom: '25px'
  },
  alert: {
    background: '#fed7d7',
    color: '#c53030',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center'
  },
  formGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    color: '#4a5568',
    fontWeight: '500',
    marginBottom: '8px',
    fontSize: '14px'
  },
  labelIcon: {
    marginRight: '8px',
    color: '#667eea',
    width: '16px'
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '16px',
    transition: 'border-color 0.3s ease',
    outline: 'none'
  },
  passwordContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  },
  passwordToggle: {
    position: 'absolute',
    right: '15px',
    background: 'none',
    border: 'none',
    color: '#718096',
    cursor: 'pointer',
    fontSize: '16px',
    padding: '5px'
  },
  error: {
    color: '#e53e3e',
    fontSize: '12px',
    marginTop: '5px',
    display: 'block'
  },
  rememberContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '25px',
    fontSize: '14px'
  },
  rememberLabel: {
    display: 'flex',
    alignItems: 'center',
    color: '#4a5568',
    cursor: 'pointer'
  },
  checkbox: {
    marginRight: '8px'
  },
  forgotLink: {
    color: '#667eea',
    textDecoration: 'none'
  },
  submitButton: {
    width: '100%',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: 'white',
    border: 'none',
    padding: '15px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  submitButtonLoading: {
    opacity: '0.7',
    cursor: 'not-allowed'
  },
  demoContainer: {
    borderTop: '1px solid #e2e8f0',
    paddingTop: '20px',
    marginBottom: '20px'
  },
  demoTitle: {
    textAlign: 'center',
    color: '#718096',
    marginBottom: '15px',
    fontSize: '14px',
    margin: '0 0 15px 0'
  },
  demoButtons: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'center',
    marginBottom: '10px'
  },
  demoButton: {
    background: '#edf2f7',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '6px',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  },
  credentialsInfo: {
    marginBottom: '20px'
  },
  credentialsDetails: {
    border: '1px solid #e2e8f0',
    borderRadius: '6px',
    padding: '10px'
  },
  credentialsSummary: {
    cursor: 'pointer',
    fontSize: '12px',
    color: '#667eea',
    fontWeight: '500'
  },
  credentialsList: {
    marginTop: '10px',
    fontSize: '11px',
    color: '#718096',
    lineHeight: '1.4'
  },
  footer: {
    textAlign: 'center',
    borderTop: '1px solid #e2e8f0',
    paddingTop: '20px'
  },
  footerText: {
    color: '#a0aec0',
    fontSize: '12px',
    margin: 0
  }
};

export default Login;