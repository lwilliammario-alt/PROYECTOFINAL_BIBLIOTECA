import { useEffect, useState } from "react";
import {
  getPerfil,
  cambiarPassword
} from "../services/usuarioService";

import "../styles/libros.css";

export default function Perfil() {
  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(true);
  
  const [passwordNueva, setPasswordNueva] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  
  const [mensaje, setMensaje] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    cargarPerfil();
  }, []);

  const cargarPerfil = async () => {
    setCargando(true);

    // Obtener datos guardados en el login como respaldo
    const usuarioId = localStorage.getItem("id") || localStorage.getItem("usuarioId");
    const codigoLocal = localStorage.getItem("codigo") || localStorage.getItem("userCodigo");
    const nombreLocal = localStorage.getItem("nombre") || "MARIO LAZARO IGUAVEL";
    const rolLocal = localStorage.getItem("rol") || "Estudiante";

    // Fecha actual formateada (hoy)
    const fechaHoy = new Date().toLocaleDateString();

    try {
      if (!usuarioId) {
        setPerfil({
          nombre: nombreLocal,
          codigo: codigoLocal || "N/A",
          rol: rolLocal,
          fechaRegistro: fechaHoy,
          reservasActivas: 0
        });
        setCargando(false);
        return;
      }

      const response = await getPerfil(usuarioId);
      const datos = response.data || response;

      setPerfil({
        nombre: datos.nombre || datos.Nombre || nombreLocal,
        codigo: datos.codigo || datos.Codigo || datos.codigoUsuario || codigoLocal || "N/A",
        rol: datos.rol || datos.Rol || rolLocal,
        fechaRegistro: fechaHoy,
        reservasActivas: datos.reservasActivas ?? datos.ReservasActivas ?? 0
      });

    } catch (error) {
      // Si el backend da 404, usamos los datos locales para mostrar el código y la fecha de hoy
      setPerfil({
        nombre: nombreLocal,
        codigo: codigoLocal || "N/A",
        rol: rolLocal,
        fechaRegistro: fechaHoy,
        reservasActivas: 0
      });
    } finally {
      setCargando(false);
    }
  };

  const handleCambiarPassword = async () => {
    if (!passwordNueva || !confirmarPassword) {
      setIsError(true);
      setMensaje("Por favor completa los campos de contraseña");
      return;
    }

    if (passwordNueva !== confirmarPassword) {
      setIsError(true);
      setMensaje("Las contraseñas no coinciden");
      return;
    }

    try {
      const idStorage = localStorage.getItem("id") || localStorage.getItem("usuarioId");

      const payload = {
        usuarioId: idStorage,
        passwordNueva: passwordNueva
      };

      await cambiarPassword(payload);

      setIsError(false);
      setMensaje("✅ Contraseña actualizada correctamente. Inicia sesión con tu nueva clave.");
      
      setPasswordNueva("");
      setConfirmarPassword("");

      setTimeout(() => setMensaje(""), 4000);

    } catch (error) {
      setIsError(true);
      setMensaje("❌ Error al actualizar la contraseña en el servidor");
    }
  };

  if (cargando) {
    return (
      <section className="perfil-card-single glass-card" style={{ textAlign: "center", padding: "40px" }}>
        <h2 style={{ color: "#0f4c81" }}>👤 Cargando información del perfil...</h2>
      </section>
    );
  }

  return (
    <section className="perfil-card-single glass-card">
      
      <header className="perfil-header-compact">
        <div className="perfil-avatar">👤</div>
        <div>
          <h2 className="perfil-title">Mi Perfil</h2>
          <p className="perfil-subtitle">Gestión de datos personales y seguridad</p>
        </div>
      </header>

      <hr className="glass-divider" />

      <div className="perfil-grid-layout">
        
        {/* Información del Usuario */}
        <div className="perfil-info-section">
          <h3 className="sub-title-blue">Información General</h3>
          
          <div className="info-fields-container">
            <div className="detail-item">
              <label>Nombre Completo</label>
              <div className="detail-value font-semibold">{perfil?.nombre}</div>
            </div>

            <div className="detail-item">
              <label>Código de Usuario</label>
              <div className="detail-value">{perfil?.codigo}</div>
            </div>

            <div className="detail-item">
              <label>Rol asignado</label>
              <div>
                <span className="categoria-badge">{perfil?.rol}</span>
              </div>
            </div>

            <div className="detail-item">
              <label>Fecha de Registro</label>
              <div className="detail-value">{perfil?.fechaRegistro}</div>
            </div>

            <div className="detail-item">
              <label>Reservas Activas</label>
              <div>
                <span className={`stock-badge ${perfil?.reservasActivas > 0 ? "in-stock" : "no-stock"}`}>
                  {perfil?.reservasActivas || 0} {perfil?.reservasActivas === 1 ? "libro" : "libros"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="vertical-divider"></div>

        {/* Cambiar Contraseña */}
        <div className="perfil-security-section">
          <h3 className="sub-title-blue">🔒 Cambiar Contraseña</h3>
          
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
              <label>Confirmar Nueva Contraseña</label>
              <input
                type="password"
                placeholder="Repite la nueva contraseña"
                value={confirmarPassword}
                onChange={(e) => setConfirmarPassword(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="btn-principal"
              style={{ marginTop: "10px", width: "100%" }}
              onClick={handleCambiarPassword}
            >
              Actualizar Contraseña
            </button>

            {mensaje && (
              <div className={`status-message ${isError ? "error" : "success"}`} style={{ marginTop: "10px" }}>
                {mensaje}
              </div>
            )}
          </div>
        </div>

      </div>

    </section>
  );
}