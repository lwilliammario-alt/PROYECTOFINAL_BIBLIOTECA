import React from "react";

export default function TablaLibrosAdmin({
  librosAdminFiltrados,
  busquedaAdmin,
  setBusquedaAdmin,
  categoriaAdmin,
  setCategoriaAdmin,
  categoriasUnicas,
  handleEdit,
  handleDelete
}) {
  return (
    <section className="table-container glass-card">
      {/* Filtros para la vista Admin */}
      <div className="catalog-toolbar" style={{ marginBottom: "20px" }}>
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Buscar por título o autor..."
            value={busquedaAdmin}
            onChange={(e) => setBusquedaAdmin(e.target.value)}
          />
        </div>

        <div className="category-pills">
          {categoriasUnicas.map((cat) => (
            <button
              type="button"
              key={cat}
              className={`pill-btn ${categoriaAdmin === cat ? "active" : ""}`}
              onClick={() => setCategoriaAdmin(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <table className="libros-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Categoría</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {librosAdminFiltrados.map((libro) => (
            <tr key={libro.id}>
              <td className="font-semibold">{libro.titulo}</td>
              <td>{libro.autor}</td>
              <td>
                <span className="categoria-badge">{libro.categoria}</span>
              </td>
              <td>
                <span
                  className={`stock-badge ${
                    libro.stock > 0 ? "in-stock" : "no-stock"
                  }`}
                >
                  {libro.stock}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    type="button"
                    className="btn-editar btn-sm"
                    onClick={() => handleEdit(libro)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="btn-eliminar btn-sm"
                    onClick={() => handleDelete(libro.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {librosAdminFiltrados.length === 0 && (
        <div className="empty-table-msg">
          🔎 No encontramos libros con ese criterio de búsqueda.
        </div>
      )}
    </section>
  );
}