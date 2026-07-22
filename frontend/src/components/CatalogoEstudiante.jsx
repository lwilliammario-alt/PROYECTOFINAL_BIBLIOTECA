import React from "react";

export default function CatalogoEstudiante({
  librosEstudianteFiltrados,
  busquedaLibroEstudiante,
  setBusquedaLibroEstudiante,
  categoriaSeleccionada,
  setCategoriaSeleccionada,
  categoriasUnicas,
  handleReservar
}) {
  return (
    <section className="catalog-section glass-card">
      <div className="catalog-toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Buscar por título o autor..."
            value={busquedaLibroEstudiante}
            onChange={(e) => setBusquedaLibroEstudiante(e.target.value)}
          />
        </div>

        <div className="category-pills">
          {categoriasUnicas.map((cat) => (
            <button
              type="button"
              key={cat}
              className={`pill-btn ${
                categoriaSeleccionada === cat ? "active" : ""
              }`}
              onClick={() => setCategoriaSeleccionada(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="books-grid">
        {librosEstudianteFiltrados.map((libro) => (
          <div className="book-card" key={libro.id}>
            <div className="book-card-header">
              <span className="book-icon">📖</span>
              <span
                className={`stock-badge ${
                  libro.stock > 0 ? "in-stock" : "no-stock"
                }`}
              >
                {libro.stock > 0 ? `${libro.stock} disp.` : "Agotado"}
              </span>
            </div>

            <div className="book-card-body">
              <h3>{libro.titulo}</h3>
              <p className="book-author">✍️ {libro.autor}</p>
              <span className="categoria-badge">{libro.categoria}</span>
            </div>

            <div className="book-card-footer">
              <button
                type="button"
                className="btn-principal"
                style={{ width: "100%" }}
                onClick={() => handleReservar(libro)}
                disabled={libro.stock <= 0}
              >
                {libro.stock > 0 ? "📖 Reservar Libro" : "Sin Stock"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {librosEstudianteFiltrados.length === 0 && (
        <div className="empty-table-msg">
          🔎 No encontramos libros en esta categoría o búsqueda.
        </div>
      )}
    </section>
  );
}