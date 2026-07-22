import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import { register } from "../services/registerService";
import "../styles/login.css";

export default function Login({ initialMode = false }) {
  const navigate = useNavigate();

  // Estado para controlar el deslizamiento (false = Login, true = Registro)
  const [isRegister, setIsRegister] = useState(initialMode);

  // Estados Formulario Login
  const [loginData, setLoginData] = useState({
    codigo: "",
    password: ""
  });
  const [loginMessage, setLoginMessage] = useState("");
  const [loginError, setLoginError] = useState(false);

  // Estados Formulario Registro
  const [registerData, setRegisterData] = useState({
    nombre: "",
    codigo: "",
    password: "",
    confirmarPassword: ""
  });
  const [registerMessage, setRegisterMessage] = useState("");
  const [registerError, setRegisterError] = useState(false);

  // Handlers Login
  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(loginData);
      
      // Se guarda el código en el localStorage
      localStorage.setItem("codigo", response?.data?.codigo || loginData.codigo);

      setLoginError(false);
      setLoginMessage("Acceso correcto");
      navigate("/libros");
    } catch {
      setLoginError(true);
      setLoginMessage("Credenciales incorrectas");
    }
  };

  // Handlers Registro
  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    if (registerData.password !== registerData.confirmarPassword) {
      setRegisterError(true);
      setRegisterMessage("Las contraseñas no coinciden");
      return;
    }

    try {
      await register({
        nombre: registerData.nombre,
        codigo: registerData.codigo,
        password: registerData.password
      });

      // 1. Quitamos el alert() y mostramos el mensaje en la interfaz
      setRegisterError(false);
      setRegisterMessage("✅ Usuario registrado correctamente. Volviendo al login...");

      // 2. Esperamos 1.5 segundos para que el usuario lea el mensaje y luego deslizamos
      setTimeout(() => {
        setIsRegister(false);
        setRegisterMessage("");
        // Limpiamos los campos del registro
        setRegisterData({ nombre: "", codigo: "", password: "", confirmarPassword: "" });
      }, 1500);

    } catch {
      setRegisterError(true);
      setRegisterMessage("No fue posible registrar el usuario");
    }
  };

  return (
    <main className="login-page">
      <div className={`login-wrapper liquid-card ${isRegister ? "active-register" : ""}`}>
        
        {/* PANEL SLIDER (IMAGEN FLOTANTE QUE SE MUEVE DE LADO A LADO) */}
        <div className="sliding-overlay">
          <div className="overlay-content">
            <h3>Municipalidad Provincial de Yauli - La Oroya</h3>
            <p>
              {isRegister
                ? "¿Ya tienes una cuenta registrada?"
                : "Sistema de Reserva y Gestión Bibliotecaria Digital."}
            </p>
          </div>
        </div>

        {/* FORMULARIO DE LOGIN (IZQUIERDA) */}
        <div className="form-panel login-panel">
          <form className="login-form" onSubmit={handleLoginSubmit}>
            <header className="login-header">
              <h1>Iniciar Sesión</h1>
              <div className="login-subtitle">Sistema de Reserva Bibliotecaria</div>
            </header>

            <div className="input-key-group">
              <input
                type="text"
                name="codigo"
                placeholder="Código de usuario"
                value={loginData.codigo}
                onChange={handleLoginChange}
                className="liquid-input"
                required
              />
            </div>

            <div className="input-key-group">
              <input
                type="password"
                name="password"
                placeholder="Contraseña"
                value={loginData.password}
                onChange={handleLoginChange}
                className="liquid-input"
                required
              />
            </div>

            <button type="submit" className="glass-btn-submit">
              Iniciar Sesión
            </button>

            {loginMessage && (
              <p className={`status-message ${loginError ? "error" : "success"}`}>
                {loginMessage}
              </p>
            )}

            <footer className="login-footer">
              <p>Consulta disponibilidad, reserva libros y gestiona préstamos.</p>
              <div className="register-link">
                ¿No tienes cuenta?
                <span onClick={() => setIsRegister(true)} className="link-span">
                  Registrarse
                </span>
              </div>
            </footer>
          </form>
        </div>

        {/* FORMULARIO DE REGISTRO (DERECHA) */}
        <div className="form-panel register-panel">
          <form className="login-form" onSubmit={handleRegisterSubmit}>
            <header className="login-header">
              <h1>Registro de Usuario</h1>
              <div className="login-subtitle">Biblioteca Municipal</div>
            </header>

            <div className="input-key-group">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre completo"
                value={registerData.nombre}
                onChange={handleRegisterChange}
                className="liquid-input"
                required
              />
            </div>

            <div className="input-key-group">
              <input
                type="text"
                name="codigo"
                placeholder="Código o DNI"
                value={registerData.codigo}
                onChange={handleRegisterChange}
                className="liquid-input"
                required
              />
            </div>

            <div className="input-key-group">
              <input
                type="password"
                name="password"
                placeholder="Contraseña"
                value={registerData.password}
                onChange={handleRegisterChange}
                className="liquid-input"
                required
              />
            </div>

            <div className="input-key-group">
              <input
                type="password"
                name="confirmarPassword"
                placeholder="Confirmar contraseña"
                value={registerData.confirmarPassword}
                onChange={handleRegisterChange}
                className="liquid-input"
                required
              />
            </div>

            <button type="submit" className="glass-btn-submit">
              Registrarse
            </button>

            {registerMessage && (
              <p className={`status-message ${registerError ? "error" : "success"}`}>
                {registerMessage}
              </p>
            )}

            <footer className="login-footer">
              <div className="register-link">
                ¿Ya tienes cuenta?
                <span onClick={() => setIsRegister(false)} className="link-span">
                  Volver al Login
                </span>
              </div>
            </footer>
          </form>
        </div>

      </div>
    </main>
  );
}