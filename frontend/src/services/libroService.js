import axios from "axios";

const API_URL = "http://localhost:5117/api/Libro";

export const getLibros = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addLibro = async (libro) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(
    API_URL,
    libro,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const updateLibro = async (libro) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(
    API_URL,
    libro,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const deleteLibro = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.delete(
    `${API_URL}/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

// ---------------------------------------------------------
// FUNCIONES PARA EXCEL
// ---------------------------------------------------------

export const descargarPlantillaExcel = async () => {
  try {
    const response = await axios.get(`${API_URL}/descargar-plantilla`, {
      responseType: "arraybuffer", // Usar arraybuffer evita corrupción de bytes en Axios
      headers: {
        "Accept": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      }
    });

    const blob = new Blob([response.data], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Plantilla_Carga_Libros.xlsx";
    document.body.appendChild(link);
    link.click();

    // Limpieza
    setTimeout(() => {
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }, 100);
  } catch (error) {
    console.error("Error al descargar la plantilla Excel:", error);
    alert("No se pudo descargar la plantilla Excel. Revisa la consola.");
  }
};

export const subirExcelLibros = async (archivoExcel) => {
  const token = localStorage.getItem("token");
  const formData = new FormData();
  formData.append("archivo", archivoExcel);

  const response = await axios.post(
    `${API_URL}/cargar-excel`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data"
      }
    }
  );

  return response.data;
};