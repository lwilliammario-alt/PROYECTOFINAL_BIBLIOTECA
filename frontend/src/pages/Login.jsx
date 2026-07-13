import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../services/authService";

import "../styles/login.css";

export default function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    codigo: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await login(formData);

      setMessage("Acceso correcto");

      navigate("/libros");

    } catch {

      setMessage("Credenciales incorrectas");
    }
  };

  return (

    <main className="login-page">

      <div className="login-wrapper">

        <div className="login-right"></div>

        <div className="login-left">

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            <h1>
              Sistema de Reserva Bibliotecaria
            </h1>

            <div className="login-subtitle">

              Municipalidad Provincial
              de Yauli - La Oroya

            </div>

            <input
              type="text"
              name="codigo"
              placeholder="Código de usuario"
              value={formData.codigo}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={formData.password}
              onChange={handleChange}
            />

            <button type="submit">

              Iniciar Sesión

            </button>

            {message && (

              <p>
                {message}
              </p>

            )}

            <div className="login-footer">

              Consulta disponibilidad,
              reserva libros y gestiona préstamos.
              <div className="register-link">

                ¿No tienes cuenta?

                <span
                  onClick={() => navigate("/register")}
                >
                  Registrarse
                </span>

              </div>


            </div>

          </form>

        </div>

      </div>

    </main>
  );
}