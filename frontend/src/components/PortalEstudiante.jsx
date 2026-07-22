import React from "react";

export default function PortalEstudiante({
  reservas,
  libros,
  topLibrosReservados,
  handleReservar
}) {
  const reservasActivasCount = reservas.filter(
    (r) => r.estado === "Pendiente" || r.estado === "Prestado"
  ).length;

  return (
    <section className="dashboard-grid">
      <div className="dashboard-panel glass-card student-panel">
        <div className="student-header">
          <h2>🏛️ Portal del Lector - La Oroya</h2>
          <span className="active-badge">
            📖 {reservasActivasCount} reserva(s) activa(s)
          </span>
        </div>

        <div className="student-sections-grid">
          {libros.length > 0 && (
            <div className="recommendation-card">
              <span className="tag-recommendation">🌟 Recomendación para ti</span>
              <h4>{libros[0].titulo}</h4>
              <p className="author-text">Por: {libros[0].autor}</p>
              <div className="card-footer-flex">
                <span className="categoria-badge">{libros[0].categoria}</span>
                <button
                  type="button"
                  className="btn-principal btn-sm"
                  onClick={() => handleReservar(libros[0])}
                  disabled={libros[0].stock <= 0}
                >
                  📖 Reservar
                </button>
              </div>
            </div>
          )}

          <div className="student-info-card">
            <h4>🔥 Tendencia en la Biblioteca</h4>
            {topLibrosReservados.length > 0 ? (
              <ul className="mini-top-list">
                {topLibrosReservados.slice(0, 2).map(([titulo], i) => (
                  <li key={i}>✨ {titulo}</li>
                ))}
              </ul>
            ) : (
              <p className="subtext-info">
                Inicia la tendencia realizando tu primera reserva.
              </p>
            )}
          </div>

          <div className="student-info-card schedule-card">
            <h4>📍 Recojo & Horarios</h4>
            <p>Biblioteca Municipal Yauli - La Oroya</p>
            <small>⏰ Lun - Vie: 8:00 a.m. - 5:00 p.m.</small>
          </div>
        </div>
      </div>
    </section>
  );
}