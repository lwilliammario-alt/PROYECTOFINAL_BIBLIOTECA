import React from "react";

export default function LibrosMasReservados({ topLibrosReservados }) {
  return (
    <div className="top-books-section glass-card" style={{ marginTop: "1rem" }}>
      <h3>📚 Libros Más Reservados</h3>
      {topLibrosReservados.length > 0 ? (
        <ol className="top-books-list">
          {topLibrosReservados.map(([titulo, cantidad], index) => (
            <li key={index}>
              <span className="book-title">{titulo}</span>
              <span className="count-badge">
                {cantidad} {cantidad === 1 ? "reserva" : "reservas"}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="no-data-text">Aún no hay reservas registradas.</p>
      )}
    </div>
  );
}