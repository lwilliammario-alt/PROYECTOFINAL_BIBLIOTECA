import { useEffect, useState } from "react";
import {
  getPerfil,
  cambiarPassword
} from "../services/usuarioService";

import "../styles/libros.css";

export default function Perfil() {

  const [perfil, setPerfil] = useState(null);
  const [passwordNueva, setPasswordNueva] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    cargarPerfil();
  }, []);

  const cargarPerfil = async () => {
    try {
      const usuarioId = localStorage.getItem("id");
      const response = await getPerfil(usuarioId);
      setPerfil(response.data);
    } catch (error) {
      console.error(error);
      setIsError(true);
      setMensaje("Error al cargar perfil");
    }
  };

  const handleCambiarPassword = async () => {
    if (passwordNueva !== confirmarPassword) {
      setIsError(true);
      setMensaje("Las contraseñas no coinciden");
      return;
    }

    try {
      await cambiarPassword({
        usuarioId: localStorage.getItem("id"),
        passwordNueva
      });

      setIsError(false);
      setMensaje("Contraseña actualizada correctamente");
      setPasswordNueva("");
      setConfirmarPassword("");

      setTimeout(() => setMensaje(""), 3000);

    } catch {
      setIsError(true);
      setMensaje("Error al actualizar contraseña");
    }
  };

  if (!perfil) {
    return (
      <section className="perfil-card-single glass-card" style={{ textAlign: "center" }}>
        <h2>👤 Cargando perfil...</h2>
      </section>
    );
  }

  return (
    <section className="perfil-card-single glass-card">
      
      {/* Encabezado Único */}
      <header className="perfil-header-compact">
        <div className="perfil-avatar">👤</div>
        <div>
          <h2>Mi Perfil</h2>
          <p className="perfil-subtitle">Gestión de usuario y seguridad</p>
        </div>
      </header>

      <hr className="glass-divider" />

      {/* Grid Horizontal de 2 Columnas */}
      <div className="perfil-grid-layout">
        
        {/* Columna Izquierda: Datos del Usuario */}
        <div className="perfil-info-section">
          <h3>Información General</h3>
          
          <div className="info-fields-container">
            <div className="detail-item">
              <label>Nombre Completo</label>
              <div className="detail-value font-semibold">{perfil.nombre}</div>
            </div>

            <div className="detail-item">
              <label>Código de Usuario</label>
              <div className="detail-value">{perfil.codigo}</div>
            </div>

            <div className="detail-item">
              <label>Rol asignado</label>
              <div>
                <span className="categoria-badge">{perfil.rol}</span>
              </div>
            </div>

            <div className="detail-item">
              <label>Fecha de Registro</label>
              <div className="detail-value">
                {new Date(perfil.fechaRegistro).toLocaleDateString()}
              </div>
            </div>

            <div className="detail-item">
              <label>Reservas Activas</label>
              <div>
                <span className={`stock-badge ${perfil.reservasActivas > 0 ? "in-stock" : "no-stock"}`}>
                  {perfil.reservasActivas} {perfil.reservasActivas === 1 ? "libro" : "libros"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Separador Vertical (solo en PC) */}
        <div className="vertical-divider"></div>

        {/* Columna Derecha: Cambiar Contraseña */}
        <div className="perfil-security-section">
          <h3>🔒 Cambiar Contraseña</h3>
          
          <div className="password-form-compact">
            <div className="input-group">
              <label>Nueva Contraseña</label>
              <input
                type="password"
                placeholder="Ingresa la nueva contraseña"
                value={passwordNueva}
                onChange={(e) => setPasswordNueva(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Confirmar Contraseña</label>
              <input
                type="password"
                placeholder="Repite la nueva contraseña"
                value={confirmarPassword}
                onChange={(e) => setConfirmarPassword(e.target.value)}
              />
            </div>

            <button
              className="btn-principal"
              onClick={handleCambiarPassword}
            >
              Actualizar Contraseña
            </button>

            {mensaje && (
              <div className={`status-message ${isError ? "error" : "success"}`}>
                {mensaje}
              </div>
            )}
          </div>
        </div>

      </div>

    </section>
  );
}