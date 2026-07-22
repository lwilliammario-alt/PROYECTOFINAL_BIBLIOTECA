import axios from "axios";

const API_URL = "http://localhost:5117/api/Reserva";

export const reservarLibro = async (reserva) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(
    API_URL,
    reserva,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const getReservas = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    API_URL,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

// Nueva función agregada para consumir el endpoint "api/Reserva/mis/{id}"
export const getMisReservas = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    `${API_URL}/mis/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const getReservasAdmin = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    `${API_URL}/admin`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const entregarLibro = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(
    `${API_URL}/entregar/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const devolverLibro = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(
    `${API_URL}/devolver/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};