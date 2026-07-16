import axios from "axios";

const API_URL = "http://localhost:5117/api/Auth/login";

export const login = async (data) => {

  const response = await axios.post(
    API_URL,
    data
  );

  if (response.data.token) {

    localStorage.setItem(
      "token",
      response.data.token
    );

    localStorage.setItem(
      "id",
      response.data.id
    );

    localStorage.setItem(
      "nombre",
      response.data.nombre
    );

    localStorage.setItem(
      "rol",
      response.data.rol
    );
  }

  return response.data;
};