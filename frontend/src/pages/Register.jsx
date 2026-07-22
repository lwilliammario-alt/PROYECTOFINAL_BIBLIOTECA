import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/registerService";
import "../styles/login.css";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    codigo: "",
    password: "",
    confirmarPassword: ""
  });

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false); // Para controlar el tipo de mensaje (éxito o error)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmarPassword) {
      setMessage("Las contraseñas no coinciden");
      setIsSuccess(false);
      return;
    }

    try {
      await register({
        nombre: formData.nombre,
        codigo: formData.codigo,
        password: formData.password
      });

      // 1. Quitamos el alert() y mostramos el mensaje en la pantalla
      setMessage("✅ Usuario registrado correctamente. Redirigiendo...");
      setIsSuccess(true);

      // 2. Esperamos 2 segundos antes de redirigir para que el usuario lea el mensaje
      setTimeout(() => {
        navigate("/");
      }, 2000);

    } catch {
      setMessage("❌ No fue posible registrar el usuario");
      setIsSuccess(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-wrapper">
        <div className="login-right"></div>

        <div className="login-left">
          <form className="login-form" onSubmit={handleSubmit}>
            <h1>Registro de Usuario</h1>
            <div className="login-subtitle">
              Biblioteca Municipal de Yauli - La Oroya
            </div>

            <input
              type="text"
              name="nombre"
              placeholder="Nombre completo"
              value={formData.nombre}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="codigo"
              placeholder="Código o DNI"
              value={formData.codigo}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="confirmarPassword"
              placeholder="Confirmar contraseña"
              value={formData.confirmarPassword}
              onChange={handleChange}
              required
            />

            <button type="submit">Registrarse</button>

            {/* Mensaje integrado en la pantalla */}
            {message && (
              <p className={`form-message ${isSuccess ? "success" : "error"}`}>
                {message}
              </p>
            )}

            <button type="button" onClick={() => navigate("/")}>
              Volver al Login
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}