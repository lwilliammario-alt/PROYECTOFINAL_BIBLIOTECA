import React from "react";

export default function FormularioLibro({
  formData,
  handleChange,
  handleSubmit,
  editando,
  limpiarFormulario
}) {
  return (
    <form className="libro-form glass-card" onSubmit={handleSubmit}>
      <h2>{editando ? "Editar Libro" : "Nuevo Libro"}</h2>

      <div className="input-group">
        <input
          type="text"
          name="titulo"
          placeholder="Título"
          value={formData.titulo}
          onChange={handleChange}
          required
        />
      </div>

      <div className="input-group">
        <input
          type="text"
          name="autor"
          placeholder="Autor"
          value={formData.autor}
          onChange={handleChange}
          required
        />
      </div>

      <div className="input-group">
        <input
          type="text"
          name="categoria"
          placeholder="Categoría"
          value={formData.categoria}
          onChange={handleChange}
          required
        />
      </div>

      <div className="input-group">
        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={formData.stock}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-principal">
          {editando ? "Guardar Cambios" : "Agregar Libro"}
        </button>

        {editando && (
          <button
            type="button"
            className="btn-cancelar"
            onClick={limpiarFormulario}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}