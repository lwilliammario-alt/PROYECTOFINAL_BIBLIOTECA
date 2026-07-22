import React from "react";

export default function BarraBusquedaLibros({
  busqueda,
  setBusqueda,
  categoriaSeleccionada,
  setCategoriaSeleccionada,
  categorias
}) {
  return (
    <div className="catalog-toolbar" style={{ marginBottom: "20px" }}>
      {/* Buscador por Título / Autor */}
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Buscar por título o autor..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* Chips / Pills de Categorías */}
      <div className="category-pills">
        {categorias.map((cat) => (
          <button
            type="button"
            key={cat}
            className={`pill-btn ${categoriaSeleccionada === cat ? "active" : ""}`}
            onClick={() => setCategoriaSeleccionada(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}