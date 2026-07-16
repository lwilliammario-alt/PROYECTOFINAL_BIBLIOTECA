import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Perfil from "./Perfil";
import { getLibros, addLibro, updateLibro, deleteLibro } from "../services/libroService";
import {
  reservarLibro,
  getMisReservas,
  getReservasAdmin,
  entregarLibro,
  devolverLibro
} from "../services/reservaService";
import "../styles/libros.css";

export default function Libros() {
  const navigate = useNavigate();
  const [libros, setLibros] = useState([]);
  const [editando, setEditando] = useState(false);
  
  const [vista, setVista] = useState("libros");
  const [reservas, setReservas] = useState([]);
  const [reservasAdmin, setReservasAdmin] = useState([]);

  const [mensaje, setMensaje] = useState("");
  const rol = localStorage.getItem("rol");
  const nombre = localStorage.getItem("nombre");

  const cargarLibros = async () => {
    const data = await getLibros();
    setLibros(data);
  };

  const cargarReservas = async () => {
    const id = localStorage.getItem("id");
    const data = await getMisReservas(id);
    setReservas(data);
  };

  const cargarReservasAdmin = async () => {
    const data = await getReservasAdmin();
    setReservasAdmin(data);
  };

  useEffect(() => {
    cargarLibros();
    if (rol === "Estudiante") {
      cargarReservas();
    }
    if (rol === "Admin") {
      cargarReservasAdmin();
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const [formData, setFormData] = useState({
    titulo: "",
    autor: "",
    categoria: "",
    stock: 1
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const limpiarFormulario = () => {
    setFormData({
      titulo: "",
      autor: "",
      categoria: "",
      stock: 1
    });
    setEditando(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editando) {
        await updateLibro(formData);
        alert("Libro actualizado");
      } else {
        const nuevoLibro = {
          titulo: formData.titulo,
          autor: formData.autor,
          categoria: formData.categoria,
          stock: Number(formData.stock)
        };
        await addLibro(nuevoLibro);
        alert("Libro agregado");
      }
      limpiarFormulario();
      cargarLibros();
    } catch (error) {
      console.error(error);
      alert("Error al guardar");
    }
  };

  const handleEdit = (libro) => {
    setFormData({
      id: libro.id,
      titulo: libro.titulo,
      autor: libro.autor,
      categoria: libro.categoria,
      stock: libro.stock
    });
    setEditando(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteLibro(id);
      alert("Libro eliminado");
      cargarLibros();
    } catch {
      alert("Error al eliminar");
    }
  };

  const handleReservar = async (libro) => {
    try {
      const reserva = {
        usuarioId: localStorage.getItem("id"),
        libroId: libro.id
      };

      await reservarLibro(reserva);
      cargarReservas();

      setMensaje("✅ Reserva realizada correctamente. Acérquese a la Biblioteca Municipal para recoger el libro.");
      setTimeout(() => setMensaje(""), 3000);
      cargarLibros(); 
    } catch (error) {
      console.log(error.response);
      setMensaje("❌ No se pudo realizar la reserva.");
    }
  };

  const handleEntregar = async (id) => {
    await entregarLibro(id);
    cargarReservasAdmin();
    setMensaje("✅ Libro entregado correctamente.");
    setTimeout(() => setMensaje(""), 3000);
  };

  const handleDevolver = async (id) => {
    await devolverLibro(id);
    cargarReservasAdmin();
    cargarLibros();
    setMensaje("✅ Libro devuelto correctamente.");
    setTimeout(() => setMensaje(""), 3000);
  };

  return (
    <main className="libros-container">
      <div className="libros-header">
        <div>
          <h1>Sistema de Reserva Bibliotecaria</h1>
          <h3>Bienvenido: {nombre} ({rol})</h3>
        </div>
        
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button
            className="btn-principal"
            onClick={() => setVista("libros")}
          >
            📚 Libros
          </button>

          {/* MENÚ ESTUDIANTE */}
          {rol === "Estudiante" && (
            <>
              <button
                className="btn-principal"
                onClick={() => setVista("reservas")}
              >
                📖 Mis Reservas
              </button>

              <button
                className="btn-principal"
                onClick={() => setVista("perfil")}
              >
                👤 Mi Perfil
              </button>
            </>
          )}

          {/* MENÚ ADMIN */}
          {rol === "Admin" && (
            <button
              className="btn-principal"
              onClick={() => {
                cargarReservasAdmin();
                setVista("adminReservas");
              }}
            >
              📋 Reservas
            </button>
          )}

          <button
            className="btn-logout"
            onClick={handleLogout}
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      {mensaje && (
        <div className="mensaje-reserva">
          {mensaje}
        </div>
      )}

      {/* Dashboard / Formulario solo en la vista de libros */}
      {vista === "libros" && (
        <section className="dashboard-grid">
          {rol === "Admin" && (
            <form className="libro-form" onSubmit={handleSubmit}>
              <h2>{editando ? "Editar Libro" : "Nuevo Libro"}</h2>

              <input
                type="text"
                name="titulo"
                placeholder="Título"
                value={formData.titulo}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="autor"
                placeholder="Autor"
                value={formData.autor}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="categoria"
                placeholder="Categoría"
                value={formData.categoria}
                onChange={handleChange}
                required
              />
              <input
                type="number"
                name="stock"
                placeholder="Stock"
                value={formData.stock}
                onChange={handleChange}
                required
              />
              
              <button type="submit" className="btn-principal">
                {editando ? "Guardar Cambios" : "Agregar Libro"}
              </button>

              {editando && (
                <button type="button" className="btn-cancelar" onClick={limpiarFormulario}>
                  Cancelar
                </button>
              )}
            </form>
          )}

          <div className="dashboard-panel">
            <h2>Panel Estadístico</h2>
            <p>Próximamente podrás visualizar:</p>
            <ul>
              <li>📚 Libros más reservados</li>
              <li>📈 Estadísticas de lectura</li>
              <li>👥 Usuarios activos</li>
              <li>🔄 Préstamos realizados</li>
            </ul>
          </div>
        </section>
      )}

      {/* Vista: Libros */}
      {vista === "libros" && (
        <table className="libros-table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>Categoría</th>
              <th>Stock</th>
              {rol === "Estudiante" && <th>Acción</th>}
              {rol === "Admin" && <th>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {libros.map((libro) => (
              <tr key={libro.id}>
                <td>{libro.titulo}</td>
                <td>{libro.autor}</td>
                <td>{libro.categoria}</td>
                <td>
                  <span className="stock-badge">
                    {libro.stock}
                  </span>
                </td>
                {rol === "Estudiante" && (
                  <td>
                    <button
                      className="btn-principal"
                      onClick={() => handleReservar(libro)}
                    >
                      📖 Reservar
                    </button>
                  </td>
                )}
                {rol === "Admin" && (
                  <td>
                    <button className="btn-editar" onClick={() => handleEdit(libro)}>
                      Editar
                    </button>
                    <button className="btn-eliminar" onClick={() => handleDelete(libro.id)}>
                      Eliminar
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Vista: Mis Reservas */}
      {vista === "reservas" && (
        <div>
          <h2>📖 Mis Reservas</h2>
          <table className="libros-table">
            <thead>
              <tr>
                <th>Libro</th>
                <th>Fecha</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((r) => (
                <tr key={r.id}>
                  <td>{r.libro}</td>
                  <td>
                    {new Date(r.fechaReserva).toLocaleDateString()}
                  </td>
                  <td>
                    <span
                      className={
                        r.estado === "Pendiente"
                          ? "estado-pendiente"
                          : "estado-entregado"
                      }
                    >
                      {r.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Vista: Reservas Admin */}
      {vista === "adminReservas" && (
        <div>
          <h2>📋 Gestión de Reservas</h2>
          <table className="libros-table">
            <thead>
              <tr>
                <th>Estudiante</th>
                <th>Libro</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {reservasAdmin.map((r) => (
                <tr key={r.id}>
                  <td>{r.estudiante}</td>
                  <td>{r.libro}</td>
                  <td>{new Date(r.fechaReserva).toLocaleDateString()}</td>
                  <td>
                    <span className={
                      r.estado === "Pendiente"
                        ? "estado-pendiente"
                        : r.estado === "Prestado"
                        ? "estado-prestado"
                        : "estado-devuelto"
                    }>
                      {r.estado}
                    </span>
                  </td>
                  <td>
                    {r.estado === "Pendiente" && (
                      <button
                        className="btn-principal"
                        onClick={() => handleEntregar(r.id)}
                      >
                        📦 Entregar
                      </button>
                    )}

                    {r.estado === "Prestado" && (
                      <button
                        className="btn-editar"
                        onClick={() => handleDevolver(r.id)}
                      >
                        📥 Devolver
                      </button>
                    )}

                    {r.estado === "Devuelto" && (
                      <span>✔</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Vista: Perfil */}
      {vista === "perfil" && (
        <Perfil />
      )}
    </main>
  );
}