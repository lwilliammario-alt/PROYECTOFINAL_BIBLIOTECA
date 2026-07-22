import React from "react";

export default function MisReservasEstudiante({ reservas }) {
  return (
    <section className="table-container glass-card">
      <h2 className="section-title">📖 Mis Reservas</h2>
      <table className="libros-table">
        <thead>
          <tr>
            <th>Libro</th>
            <th>Fecha</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {reservas.map((r) => (
            <tr key={r.id}>
              <td className="font-semibold">{r.libro}</td>
              <td>{new Date(r.fechaReserva).toLocaleDateString()}</td>
              <td>
                <span
                  className={`badge-status ${
                    r.estado === "Pendiente"
                      ? "estado-pendiente"
                      : "estado-entregado"
                  }`}
                >
                  {r.estado}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}