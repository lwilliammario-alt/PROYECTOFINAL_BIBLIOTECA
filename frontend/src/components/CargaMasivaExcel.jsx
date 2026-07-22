import { useState } from "react";
import { descargarPlantillaExcel, subirExcelLibros } from "../services/libroService";

export default function CargaMasivaExcel({ onCargaExitosa }) {
  const [archivo, setArchivo] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubir = async (e) => {
    e.preventDefault();
    if (!archivo) return alert("Selecciona un archivo Excel primero.");

    setCargando(true);
    setMensaje("");

    try {
      const res = await subirExcelLibros(archivo);
      setIsError(false);
      setMensaje(`✅ ${res.message}`);
      setArchivo(null);
      if (onCargaExitosa) onCargaExitosa();
    } catch (error) {
      console.error(error);
      setIsError(true);
      setMensaje("❌ Error al procesar el archivo Excel.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="carga-masiva-glass-box">
      <div className="carga-masiva-title-area">
        <h3>📊 Carga Masiva de Libros (Excel)</h3>
        <p>Añade múltiples libros a la biblioteca en 2 sencillos pasos.</p>
      </div>

      <div className="pasos-horizontal-grid">
        {/* Paso 1 */}
        <div className="paso-glass-card">
          <div className="paso-card-header">
            <span className="paso-badge">Paso 1</span>
            <h4>Obtener Plantilla</h4>
          </div>
          <p>Descarga la plantilla oficial en formato Excel.</p>
          <button 
            type="button" 
            className="btn-secundario" 
            onClick={descargarPlantillaExcel}
          >
            📥 Descargar Formato
          </button>
        </div>

        {/* Paso 2 */}
        <div className="paso-glass-card">
          <div className="paso-card-header">
            <span className="paso-badge">Paso 2</span>
            <h4>Subir Archivo</h4>
          </div>
          <p>Selecciona el archivo completado para importar.</p>
          
          <form onSubmit={handleSubir} className="upload-form-horizontal">
            <label className="custom-file-upload-glass">
              <input 
                type="file" 
                accept=".xlsx, .xls"
                onChange={(e) => setArchivo(e.target.files[0])}
              />
              {archivo ? `📄 ${archivo.name}` : "📁 Seleccionar Excel..."}
            </label>

            <button type="submit" className="btn-principal" disabled={cargando || !archivo}>
              {cargando ? "Cargando..." : "📤 Subir Excel"}
            </button>
          </form>
        </div>
      </div>

      {mensaje && (
        <div className={`status-message-excel ${isError ? "error" : "success"}`}>
          {mensaje}
        </div>
      )}
    </div>
  );
}