import React from "react";

export default function NavbarHeader({
  nombre,
  rol,
  vista,
  setVista,
  handleLogout,
  cargarReservasAdmin
}) {
  return (
    <header className="libros-header glass-card">
      <div className="header-user-info">
        <h1>Sistema de Reserva Bibliotecaria</h1>
        <h3>
          Bienvenido: <span>{nombre}</span> <small>({rol})</small>
        </h3>
      </div>

      <nav className="header-nav">
        <button
          type="button"
          className={`btn-principal ${vista === "libros" ? "active" : ""}`}
          onClick={() => setVista("libros")}
        >
          📚 Libros
        </button>

        {rol === "Estudiante" && (
          <>
            <button
              type="button"
              className={`btn-principal ${vista === "reservas" ? "active" : ""}`}
              onClick={() => setVista("reservas")}
            >
              📖 Mis Reservas
            </button>

            <button
              type="button"
              className={`btn-principal ${vista === "perfil" ? "active" : ""}`}
              onClick={() => setVista("perfil")}
            >
              👤 Mi Perfil
            </button>
          </>
        )}

        {rol === "Admin" && (
          <button
            type="button"
            className={`btn-principal ${vista === "adminReservas" ? "active" : ""}`}
            onClick={() => {
              cargarReservasAdmin();
              setVista("adminReservas");
            }}
          >
            📋 Reservas
          </button>
        )}

        <button type="button" className="btn-logout" onClick={handleLogout}>
          Cerrar Sesión
        </button>
      </nav>
    </header>
  );
}