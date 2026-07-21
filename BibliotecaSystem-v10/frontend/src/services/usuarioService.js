import axios from "axios";

const API = "http://localhost:5117/api/Usuario";

export const getPerfil = async (id) => {
  const token = localStorage.getItem("token");

  return await axios.get(
    `${API}/perfil/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
};

export const cambiarPassword = async (data) => {
  const token = localStorage.getItem("token");

  return await axios.put(
    `${API}/password`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
};