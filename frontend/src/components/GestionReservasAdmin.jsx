import React from "react";

export default function GestionReservasAdmin({
  reservasAdmin,
  reservasAdminFiltradas,
  busquedaReserva,
  setBusquedaReserva,
  filtroEstado,
  setFiltroEstado,
  handleEntregar,
  handleDevolver
}) {
  return (
    <section className="table-container glass-card">
      <div className="admin-reservas-header">
        <div>
          <h2 className="section-title">📋 Control y Gestión de Reservas</h2>
          <p className="section-subtitle">
            Administra la entrega y devolución de libros en ventanilla
          </p>
        </div>

        <div className="status-counters">
          <div className="counter-item pending">
            <span>⏳ Pendientes</span>
            <strong>
              {reservasAdmin.filter((r) => r.estado === "Pendiente").length}
            </strong>
          </div>
          <div className="counter-item active">
            <span>📖 En Préstamo</span>
            <strong>
              {reservasAdmin.filter((r) => r.estado === "Prestado").length}
            </strong>
          </div>
          <div className="counter-item done">
            <span>✔ Devueltos</span>
            <strong>
              {reservasAdmin.filter((r) => r.estado === "Devuelto").length}
            </strong>
          </div>
        </div>
      </div>

      <div className="table-toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Buscar por estudiante o libro..."
            value={busquedaReserva}
            onChange={(e) => setBusquedaReserva(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          {["Todos", "Pendiente", "Prestado", "Devuelto"].map((estado) => (
            <button
              type="button"
              key={estado}
              className={`tab-btn ${filtroEstado === estado ? "active" : ""}`}
              onClick={() => setFiltroEstado(estado)}
            >
              {estado}
            </button>
          ))}
        </div>
      </div>

      <table className="libros-table">
        <thead>
          <tr>
            <th>Estudiante</th>
            <th>Libro Solicitado</th>
            <th>Fecha Reserva</th>
            <th>Estado</th>
            <th>Acción Requerida</th>
          </tr>
        </thead>
        <tbody>
          {reservasAdminFiltradas.map((r) => (
            <tr key={r.id}>
              <td>
                <div className="student-cell">
                  <span className="student-icon">👤</span>
                  <span className="font-semibold">{r.estudiante}</span>
                </div>
              </td>
              <td className="font-semibold">{r.libro}</td>
              <td>{new Date(r.fechaReserva).toLocaleDateString()}</td>
              <td>
                <span
                  className={`badge-status ${
                    r.estado === "Pendiente"
                      ? "estado-pendiente"
                      : r.estado === "Prestado"
                      ? "estado-prestado"
                      : "estado-devuelto"
                  }`}
                >
                  {r.estado === "Pendiente" && "⏳ "}
                  {r.estado === "Prestado" && "📖 "}
                  {r.estado === "Devuelto" && "✔ "}
                  {r.estado}
                </span>
              </td>
              <td>
                {r.estado === "Pendiente" && (
                  <button
                    type="button"
                    className="btn-principal btn-sm"
                    onClick={() => handleEntregar(r.id)}
                  >
                    📦 Entregar Libro
                  </button>
                )}

                {r.estado === "Prestado" && (
                  <button
                    type="button"
                    className="btn-editar btn-sm"
                    onClick={() => handleDevolver(r.id)}
                  >
                    📥 Registrar Devolución
                  </button>
                )}

                {r.estado === "Devuelto" && (
                  <span className="check-done">✔ Proceso Completado</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {reservasAdminFiltradas.length === 0 && (
        <div className="empty-table-msg">
          📂 No se encontraron reservas que coincidan con el filtro o la búsqueda.
        </div>
      )}
    </section>
  );
}