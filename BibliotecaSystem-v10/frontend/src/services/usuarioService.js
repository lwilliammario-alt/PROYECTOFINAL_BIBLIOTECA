import axios from "axios";

const API = "http://localhost:5117/api/Usuarios";

export const getPerfil = async (id) => {
  const token = localStorage.getItem("token");

  return await axios.get(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};

export const cambiarPassword = async (data) => {
  const token = localStorage.getItem("token");

  return await axios.post(`${API}/cambiar-password`, data, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};