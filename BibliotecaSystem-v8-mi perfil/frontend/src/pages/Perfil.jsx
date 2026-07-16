import { useEffect, useState } from "react";
import {
  getPerfil,
  cambiarPassword
} from "../services/usuarioService";

export default function Perfil() {

  const [perfil, setPerfil] = useState(null);

  const [passwordNueva, setPasswordNueva] = useState("");

  const [confirmarPassword, setConfirmarPassword] = useState("");

  const [mensaje, setMensaje] = useState("");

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

      setMensaje("Error al cargar perfil");
    }
  };

  const handleCambiarPassword = async () => {

    if (passwordNueva !== confirmarPassword) {

      setMensaje("Las contraseñas no coinciden");

      return;
    }

    try {

      await cambiarPassword({
        usuarioId: localStorage.getItem("id"),
        passwordNueva
      });

      setMensaje("Contraseña actualizada correctamente");

      setPasswordNueva("");
      setConfirmarPassword("");

    } catch {

      setMensaje("Error al actualizar contraseña");
    }
  };

  if (!perfil) {

    return <h2>Cargando perfil...</h2>;
  }

  return (

    <div className="perfil-container">

      <h2>👤 Mi Perfil</h2>

      <hr />

      <p>
        <strong>Nombre:</strong> {perfil.nombre}
      </p>

      <p>
        <strong>Código:</strong> {perfil.codigo}
      </p>

      <p>
        <strong>Rol:</strong> {perfil.rol}
      </p>

      <p>
        <strong>Fecha Registro:</strong>{" "}
        {new Date(
          perfil.fechaRegistro
        ).toLocaleDateString()}
      </p>

      <p>
        <strong>Reservas Activas:</strong>{" "}
        {perfil.reservasActivas}
      </p>

      <hr />

      <h3>🔒 Cambiar Contraseña</h3>

      <input
        type="password"
        placeholder="Nueva contraseña"
        value={passwordNueva}
        onChange={(e) =>
          setPasswordNueva(e.target.value)
        }
      />

      <br /><br />

      <input
        type="password"
        placeholder="Confirmar contraseña"
        value={confirmarPassword}
        onChange={(e) =>
          setConfirmarPassword(e.target.value)
        }
      />

      <br /><br />

      <button
        onClick={handleCambiarPassword}
      >
        Cambiar Contraseña
      </button>

      {mensaje && (
        <p>{mensaje}</p>
      )}

    </div>
  );
}