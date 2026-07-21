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

  // Búsqueda y filtrado de la vista Admin Reservas
  const [busquedaReserva, setBusquedaReserva] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");

  // Filtro por categoría y búsqueda para Estudiante
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");
  const [busquedaLibroEstudiante, setBusquedaLibroEstudiante] = useState("");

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

  // Cálculos estadísticos en el cliente
  const hoy = new Date();
  const haceSieteDias = new Date();
  haceSieteDias.setDate(hoy.getDate() - 7);

  const prestamosSemana = reservasAdmin.filter((r) => {
    const fecha = new Date(r.fechaReserva);
    return fecha >= haceSieteDias && (r.estado === "Prestado" || r.estado === "Devuelto");
  }).length;

  const reservasPendientesCount = reservasAdmin.filter((r) => r.estado === "Pendiente").length;

  const topLibrosReservados = Object.entries(
    reservasAdmin.reduce((acc, curr) => {
      acc[curr.libro] = (acc[curr.libro] || 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  // Filtrado de reservas Admin
  const reservasAdminFiltradas = reservasAdmin.filter((r) => {
    const coincideEstado = filtroEstado === "Todos" || r.estado === filtroEstado;
    const coincideTexto =
      r.estudiante.toLowerCase().includes(busquedaReserva.toLowerCase()) ||
      r.libro.toLowerCase().includes(busquedaReserva.toLowerCase());
    return coincideEstado && coincideTexto;
  });

  // Lista única de categorías
  const categoriasUnicas = ["Todas", ...new Set(libros.map((l) => l.categoria).filter(Boolean))];

  // Filtrar catálogo para Estudiante
  const librosEstudianteFiltrados = libros.filter((l) => {
    const coincideCat = categoriaSeleccionada === "Todas" || l.categoria === categoriaSeleccionada;
    const coincideTexto =
      l.titulo.toLowerCase().includes(busquedaLibroEstudiante.toLowerCase()) ||
      l.autor.toLowerCase().includes(busquedaLibroEstudiante.toLowerCase());
    return coincideCat && coincideTexto;
  });

  return (
    <main className="libros-container">
      {/* Encabezado Principal */}
      <header className="libros-header glass-card">
        <div className="header-user-info">
          <h1>Sistema de Reserva Bibliotecaria</h1>
          <h3>Bienvenido: <span>{nombre}</span> <small>({rol})</small></h3>
        </div>
        
        <nav className="header-nav">
          <button
            type="button"
            className={`btn-principal ${vista === "libros" ? "active" : ""}`}
            onClick={() => setVista("libros")}
          >
            📚 Libros
          </button>

          {/* MENÚ ESTUDIANTE */}
          {rol === "Estudiante" && (
            <>
              <button
                type="button"
                className={`btn-principal ${vista === "reservas" ? "active" : ""}`}
                onClick={() => setVista("reservas")}
              >
                📖 Mis Reservas
              </button>

              <button
                type="button"
                className={`btn-principal ${vista === "perfil" ? "active" : ""}`}
                onClick={() => setVista("perfil")}
              >
                👤 Mi Perfil
              </button>
            </>
          )}

          {/* MENÚ ADMIN */}
          {rol === "Admin" && (
            <button
              type="button"
              className={`btn-principal ${vista === "adminReservas" ? "active" : ""}`}
              onClick={() => {
                cargarReservasAdmin();
                setVista("adminReservas");
              }}
            >
              📋 Reservas
            </button>
          )}

          <button
            type="button"
            className="btn-logout"
            onClick={handleLogout}
          >
            Cerrar Sesión
          </button>
        </nav>
      </header>

      {mensaje && (
        <div className="mensaje-reserva glass-card">
          {mensaje}
        </div>
      )}

      {/* Panel Superior / Dashboard */}
      {vista === "libros" && (
        <section className="dashboard-grid">
          
          {/* FORMULARIO SOLO ADMIN */}
          {rol === "Admin" && (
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
                  <button type="button" className="btn-cancelar" onClick={limpiarFormulario}>
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          )}

          {/* PANEL ESTADÍSTICO PARA ADMIN */}
          {rol === "Admin" && (
            <div className="dashboard-panel glass-card">
              <h2>📊 Métricas y Gestión Semanal</h2>
              
              <div className="metrics-row">
                <div className="metric-box">
                  <span className="metric-number">{prestamosSemana}</span>
                  <span className="metric-label">🔄 Préstamos en la Semana</span>
                </div>

                <div className="metric-box">
                  <span className="metric-number">{reservasPendientesCount}</span>
                  <span className="metric-label">⏳ Pendientes de Entrega</span>
                </div>
              </div>

              <div className="top-books-section">
                <h3>📚 Libros Más Reservados</h3>
                {topLibrosReservados.length > 0 ? (
                  <ol className="top-books-list">
                    {topLibrosReservados.map(([titulo, cantidad], index) => (
                      <li key={index}>
                        <span className="book-title">{titulo}</span>
                        <span className="count-badge">{cantidad} {cantidad === 1 ? 'reserva' : 'reservas'}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="no-data-text">Aún no hay reservas registradas.</p>
                )}
              </div>
            </div>
          )}

          {/* PANEL PARA ESTUDIANTE */}
          {rol === "Estudiante" && (
            <div className="dashboard-panel glass-card student-panel">
              <div className="student-header">
                <h2>🏛️ Portal del Lector - La Oroya</h2>
                <span className="active-badge">
                  📖 {reservas.filter(r => r.estado === "Pendiente" || r.estado === "Prestado").length} reserva(s) activa(s)
                </span>
              </div>

              <div className="student-sections-grid">
                
                {libros.length > 0 && (
                  <div className="recommendation-card">
                    <span className="tag-recommendation">🌟 Recomendación para ti</span>
                    <h4>{libros[0].titulo}</h4>
                    <p className="author-text">Por: {libros[0].autor}</p>
                    <div className="card-footer-flex">
                      <span className="categoria-badge">{libros[0].categoria}</span>
                      <button
                        type="button"
                        className="btn-principal btn-sm"
                        onClick={() => handleReservar(libros[0])}
                        disabled={libros[0].stock <= 0}
                      >
                        📖 Reservar
                      </button>
                    </div>
                  </div>
                )}

                <div className="student-info-card">
                  <h4>🔥 Tendencia en la Biblioteca</h4>
                  {topLibrosReservados.length > 0 ? (
                    <ul className="mini-top-list">
                      {topLibrosReservados.slice(0, 2).map(([titulo], i) => (
                        <li key={i}>✨ {titulo}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="subtext-info">Inicia la tendencia realizando tu primera reserva.</p>
                  )}
                </div>

                <div className="student-info-card schedule-card">
                  <h4>📍 Recojo & Horarios</h4>
                  <p>Biblioteca Municipal Yauli - La Oroya</p>
                  <small>⏰ Lun - Vie: 8:00 a.m. - 5:00 p.m.</small>
                </div>

              </div>
            </div>
          )}

        </section>
      )}

      {/* VISTA CATÁLOGO DE LIBROS */}
      {vista === "libros" && (
        <>
          {/* MODO ESTUDIANTE: GRID DE TARJETAS */}
          {rol === "Estudiante" ? (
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
                      className={`pill-btn ${categoriaSeleccionada === cat ? "active" : ""}`}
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
                      <span className={`stock-badge ${libro.stock > 0 ? 'in-stock' : 'no-stock'}`}>
                        {libro.stock > 0 ? `${libro.stock} disp.` : 'Agotado'}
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
          ) : (
            /* MODO ADMIN: TABLA TRADICIONAL CON CLASES CORREGIDAS */
            <section className="table-container glass-card">
              <table className="libros-table">
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Autor</th>
                    <th>Categoría</th>
                    <th>Stock</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {libros.map((libro) => (
                    <tr key={libro.id}>
                      <td className="font-semibold">{libro.titulo}</td>
                      <td>{libro.autor}</td>
                      <td><span className="categoria-badge">{libro.categoria}</span></td>
                      <td>
                        <span className={`stock-badge ${libro.stock > 0 ? 'in-stock' : 'no-stock'}`}>
                          {libro.stock}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            type="button"
                            className="btn-editar btn-sm"
                            onClick={() => handleEdit(libro)}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className="btn-eliminar btn-sm"
                            onClick={() => handleDelete(libro.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </>
      )}

      {/* Vista: Mis Reservas (Estudiante) */}
      {vista === "reservas" && (
        <section className="table-container glass-card">
          <h2 className="section-title">📖 Mis Reservas</h2>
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
                  <td className="font-semibold">{r.libro}</td>
                  <td>
                    {new Date(r.fechaReserva).toLocaleDateString()}
                  </td>
                  <td>
                    <span
                      className={`badge-status ${
                        r.estado === "Pendiente"
                          ? "estado-pendiente"
                          : "estado-entregado"
                      }`}
                    >
                      {r.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Vista: Reservas Admin */}
      {vista === "adminReservas" && (
        <section className="table-container glass-card">
          
          <div className="admin-reservas-header">
            <div>
              <h2 className="section-title">📋 Control y Gestión de Reservas</h2>
              <p className="section-subtitle">
                Administra la entrega y devolución de libros en ventanilla
              </p>
            </div>

            <div className="status-counters">
              <div className="counter-item pending">
                <span>⏳ Pendientes</span>
                <strong>{reservasAdmin.filter(r => r.estado === "Pendiente").length}</strong>
              </div>
              <div className="counter-item active">
                <span>📖 En Préstamo</span>
                <strong>{reservasAdmin.filter(r => r.estado === "Prestado").length}</strong>
              </div>
              <div className="counter-item done">
                <span>✔ Devueltos</span>
                <strong>{reservasAdmin.filter(r => r.estado === "Devuelto").length}</strong>
              </div>
            </div>
          </div>

          <div className="table-toolbar">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Buscar por estudiante o libro..."
                value={busquedaReserva}
                onChange={(e) => setBusquedaReserva(e.target.value)}
              />
            </div>

            <div className="filter-tabs">
              {["Todos", "Pendiente", "Prestado", "Devuelto"].map((estado) => (
                <button
                  type="button"
                  key={estado}
                  className={`tab-btn ${filtroEstado === estado ? "active" : ""}`}
                  onClick={() => setFiltroEstado(estado)}
                >
                  {estado}
                </button>
              ))}
            </div>
          </div>

          <table className="libros-table">
            <thead>
              <tr>
                <th>Estudiante</th>
                <th>Libro Solicitado</th>
                <th>Fecha Reserva</th>
                <th>Estado</th>
                <th>Acción Requerida</th>
              </tr>
            </thead>
            <tbody>
              {reservasAdminFiltradas.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div className="student-cell">
                      <span className="student-icon">👤</span>
                      <span className="font-semibold">{r.estudiante}</span>
                    </div>
                  </td>
                  <td className="font-semibold">{r.libro}</td>
                  <td>{new Date(r.fechaReserva).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge-status ${
                      r.estado === "Pendiente"
                        ? "estado-pendiente"
                        : r.estado === "Prestado"
                        ? "estado-prestado"
                        : "estado-devuelto"
                    }`}>
                      {r.estado === "Pendiente" && "⏳ "}
                      {r.estado === "Prestado" && "📖 "}
                      {r.estado === "Devuelto" && "✔ "}
                      {r.estado}
                    </span>
                  </td>
                  <td>
                    {r.estado === "Pendiente" && (
                      <button
                        type="button"
                        className="btn-principal btn-sm"
                        onClick={() => handleEntregar(r.id)}
                      >
                        📦 Entregar Libro
                      </button>
                    )}

                    {r.estado === "Prestado" && (
                      <button
                        type="button"
                        className="btn-editar btn-sm"
                        onClick={() => handleDevolver(r.id)}
                      >
                        📥 Registrar Devolución
                      </button>
                    )}

                    {r.estado === "Devuelto" && (
                      <span className="check-done">✔ Proceso Completado</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {reservasAdminFiltradas.length === 0 && (
            <div className="empty-table-msg">
              📂 No se encontraron reservas que coincidan con el filtro o la búsqueda.
            </div>
          )}

        </section>
      )}

      {/* Vista: Perfil */}
      {vista === "perfil" && (
        <Perfil />
      )}
    </main>
  );
}