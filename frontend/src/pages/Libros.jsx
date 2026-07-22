// ============================================================================
// ARCHIVO: Libros.jsx (Vista Principal del Dashboard de Libros y Reservas)
// ============================================================================

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

// ----------------------------------------------------------------------------
// IMPORTE DE COMPONENTES REFACTORIZADOS Y VISTAS SECUNDARIAS
// ----------------------------------------------------------------------------
import Perfil from "./Perfil"; 
import CargaMasivaExcel from "../components/CargaMasivaExcel"; // 📂 Archivo: CargaMasivaExcel.jsx (Subida de archivos Excel)
import NavbarHeader from "../components/NavbarHeader";       // 📂 Archivo: NavbarHeader.jsx (Barra superior y navegación)
import FormularioLibro from "../components/FormularioLibro"; // 📂 Archivo: FormularioLibro.jsx (Crear / Editar libros Admin)
import LibrosMasReservados from "../components/LibrosMasReservados"; // 📂 Archivo: LibrosMasReservados.jsx (Ranking top libros)
import TablaLibrosAdmin from "../components/TablaLibrosAdmin";       // 📂 Archivo: TablaLibrosAdmin.jsx (Tabla de gestión para Admin)
import PortalEstudiante from "../components/PortalEstudiante";       // 📂 Archivo: PortalEstudiante.jsx (Panel inicial Lector/Estudiante)
import CatalogoEstudiante from "../components/CatalogoEstudiante";   // 📂 Archivo: CatalogoEstudiante.jsx (Catálogo en tarjetas Estudiante)
import GestionReservasAdmin from "../components/GestionReservasAdmin"; // 📂 Archivo: GestionReservasAdmin.jsx (Administración de reservas)
import MisReservasEstudiante from "../components/MisReservasEstudiante"; // 📂 Archivo: MisReservasEstudiante.jsx (Historial del estudiante)

// ----------------------------------------------------------------------------
// SERVICIOS (PETICIONES AL BACKEND/API)
// ----------------------------------------------------------------------------
import {
  getLibros,
  addLibro,
  updateLibro,
  deleteLibro
} from "../services/libroService";
import {
  reservarLibro,
  getMisReservas,
  getReservasAdmin,
  entregarLibro,
  devolverLibro
} from "../services/reservaService";

// Hojas de Estilos
import "../styles/libros.css";

export default function Libros() {
  const navigate = useNavigate();

  // --------------------------------------------------------------------------
  // ESTADOS PRINCIPALES DE DATOS
  // --------------------------------------------------------------------------
  const [libros, setLibros] = useState([]);
  const [editando, setEditando] = useState(false);
  const [vista, setVista] = useState("libros"); // Controla qué pestaña se muestra ("libros", "reservas", "adminReservas", "perfil")
  const [reservas, setReservas] = useState([]);
  const [reservasAdmin, setReservasAdmin] = useState([]);

  // --------------------------------------------------------------------------
  // ESTADOS DE BÚSQUEDA Y FILTRADO DE CADA VISTA
  // --------------------------------------------------------------------------
  const [busquedaAdmin, setBusquedaAdmin] = useState("");
  const [categoriaAdmin, setCategoriaAdmin] = useState("Todas");
  const [busquedaReserva, setBusquedaReserva] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");
  const [busquedaLibroEstudiante, setBusquedaLibroEstudiante] = useState("");

  // Mensaje flotante de notificación (éxito o error)
  const [mensaje, setMensaje] = useState("");

  // Información del usuario logueado almacenada en Sesión Local
  const rol = localStorage.getItem("rol");
  const nombre = localStorage.getItem("nombre");

  // Estado para el formulario de Crear/Editar Libro
  const [formData, setFormData] = useState({
    titulo: "",
    autor: "",
    categoria: "",
    stock: 1
  });

  // --------------------------------------------------------------------------
  // CARGA INICIAL DE DATOS (PETICIONES)
  // --------------------------------------------------------------------------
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
    if (rol === "Estudiante") cargarReservas();
    if (rol === "Admin") cargarReservasAdmin();
  }, []);

  // --------------------------------------------------------------------------
  // FUNCIONES HANDLERS (LOGICA DE ACCIONES Y FORMULARIOS)
  // --------------------------------------------------------------------------
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const limpiarFormulario = () => {
    setFormData({ titulo: "", autor: "", categoria: "", stock: 1 });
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
      setMensaje(
        "✅ Reserva realizada correctamente. Acérquese a la Biblioteca Municipal para recoger el libro."
      );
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

  // --------------------------------------------------------------------------
  // CÁLCULOS MATEMÁTICOS Y FILTROS EN EL CLIENTE
  // --------------------------------------------------------------------------
  const hoy = new Date();
  const haceSieteDias = new Date();
  haceSieteDias.setDate(hoy.getDate() - 7);

  // Cantidad de préstamos de los últimos 7 días
  const prestamosSemana = reservasAdmin.filter((r) => {
    const fecha = new Date(r.fechaReserva);
    return (
      fecha >= haceSieteDias &&
      (r.estado === "Prestado" || r.estado === "Devuelto")
    );
  }).length;

  // Cantidad de reservas sin entregar aún
  const reservasPendientesCount = reservasAdmin.filter(
    (r) => r.estado === "Pendiente"
  ).length;

  // Ranking de los 3 libros más solicitados
  const topLibrosReservados = Object.entries(
    reservasAdmin.reduce((acc, curr) => {
      acc[curr.libro] = (acc[curr.libro] || 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  // Lista única de categorías extraídas de la base de datos de libros
  const categoriasUnicas = [
    "Todas",
    ...new Set(libros.map((l) => l.categoria).filter(Boolean))
  ];

  // Libros filtrados para la vista de Admin
  const librosAdminFiltrados = libros.filter((l) => {
    const coincideCat =
      categoriaAdmin === "Todas" || l.categoria === categoriaAdmin;
    const coincideTexto =
      l.titulo.toLowerCase().includes(busquedaAdmin.toLowerCase()) ||
      l.autor.toLowerCase().includes(busquedaAdmin.toLowerCase());
    return coincideCat && coincideTexto;
  });

  // Libros filtrados para el catálogo del Estudiante
  const librosEstudianteFiltrados = libros.filter((l) => {
    const coincideCat =
      categoriaSeleccionada === "Todas" || l.categoria === categoriaSeleccionada;
    const coincideTexto =
      l.titulo.toLowerCase().includes(busquedaLibroEstudiante.toLowerCase()) ||
      l.autor.toLowerCase().includes(busquedaLibroEstudiante.toLowerCase());
    return coincideCat && coincideTexto;
  });

  // Reservas filtradas para la vista de Gestión Admin
  const reservasAdminFiltradas = reservasAdmin.filter((r) => {
    const coincideEstado =
      filtroEstado === "Todos" || r.estado === filtroEstado;
    const coincideTexto =
      r.estudiante.toLowerCase().includes(busquedaReserva.toLowerCase()) ||
      r.libro.toLowerCase().includes(busquedaReserva.toLowerCase());
    return coincideEstado && coincideTexto;
  });

  // ==========================================================================
  // RENDERIZADO DEL COMPONENTE VISTA PRINCIPAL
  // ==========================================================================
  return (
    <main className="libros-container">
      
      {/* ------------------------------------------------------------------ */}
      {/* 1. NAVEGACIÓN Y CABECERA DEL SISTEMA                               */}
      {/* Llamamos a: src/components/NavbarHeader.jsx                        */}
      {/* ------------------------------------------------------------------ */}
      <NavbarHeader
        nombre={nombre}
        rol={rol}
        vista={vista}
        setVista={setVista}
        handleLogout={handleLogout}
        cargarReservasAdmin={cargarReservasAdmin}
      />

      {/* Cartel flotante de notificaciones de la acción realizada */}
      {mensaje && <div className="mensaje-reserva glass-card">{mensaje}</div>}

      {/* ------------------------------------------------------------------ */}
      {/* 2. PESTAÑA PRINCIPAL: "LIBROS" (Muestra vista Admin o Estudiante)   */}
      {/* ------------------------------------------------------------------ */}
      {vista === "libros" && (
        <>
          {/* SI ES ROL ADMIN: Muestra Formulario, Métricas y Carga Masiva */}
          {rol === "Admin" && (
            <div className="dashboard-grid">
              
              {/* COLUMNA IZQUIERDA: Formulario + Libros Top */}
              <div className="dashboard-column-left">
                {/* 📂 Llamamos al formulario: src/components/FormularioLibro.jsx */}
                <FormularioLibro
                  formData={formData}
                  handleChange={handleChange}
                  handleSubmit={handleSubmit}
                  editando={editando}
                  limpiarFormulario={limpiarFormulario}
                />

                {/* 📂 Llamamos al ranking top: src/components/LibrosMasReservados.jsx */}
                <LibrosMasReservados topLibrosReservados={topLibrosReservados} />
              </div>

              {/* COLUMNA DERECHA: Tarjetas de Métricas + Carga Masiva Excel */}
              <div className="dashboard-column-right">
                <div className="dashboard-panel glass-card">
                  <h2 style={{ color: "#0f4c81", fontSize: "1.25rem", marginBottom: "16px" }}>
                    📊 Métricas y Carga Masiva
                  </h2>
                  
                  {/* Contadores pequeños */}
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

                  {/* 📂 Llamamos a la subida Excel: src/components/CargaMasivaExcel.jsx */}
                  <div style={{ marginTop: "1rem" }}>
                    <CargaMasivaExcel onCargaExitosa={cargarLibros} />
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* SI ES ROL ESTUDIANTE: Muestra el Portal de Inicio del Lector */}
          {rol === "Estudiante" && (
            /* 📂 Llamamos al portal de estudiante: src/components/PortalEstudiante.jsx */
            <PortalEstudiante
              reservas={reservas}
              libros={libros}
              topLibrosReservados={topLibrosReservados}
              handleReservar={handleReservar}
            />
          )}

          {/* PARTE INFERIOR: TABLA (Si es Admin) O CATÁLOGO TARJETAS (Si es Estudiante) */}
          {rol === "Estudiante" ? (
            /* 📂 Llamamos al catálogo de estudiante: src/components/CatalogoEstudiante.jsx */
            <CatalogoEstudiante
              librosEstudianteFiltrados={librosEstudianteFiltrados}
              busquedaLibroEstudiante={busquedaLibroEstudiante}
              setBusquedaLibroEstudiante={setBusquedaLibroEstudiante}
              categoriaSeleccionada={categoriaSeleccionada}
              setCategoriaSeleccionada={setCategoriaSeleccionada}
              categoriasUnicas={categoriasUnicas}
              handleReservar={handleReservar}
            />
          ) : (
            /* 📂 Llamamos a la tabla con filtro Admin: src/components/TablaLibrosAdmin.jsx */
            <TablaLibrosAdmin
              librosAdminFiltrados={librosAdminFiltrados}
              busquedaAdmin={busquedaAdmin}
              setBusquedaAdmin={setBusquedaAdmin}
              categoriaAdmin={categoriaAdmin}
              setCategoriaAdmin={setCategoriaAdmin}
              categoriasUnicas={categoriasUnicas}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          )}
        </>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 3. PESTAÑA: "MIS RESERVAS" (Para el Estudiante)                    */}
      {/* ------------------------------------------------------------------ */}
      {vista === "reservas" && (
        /* 📂 Llamamos al historial del estudiante: src/components/MisReservasEstudiante.jsx */
        <MisReservasEstudiante reservas={reservas} />
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 4. PESTAÑA: "RESERVAS ADMIN" (Para Gestión de Entregas)            */}
      {/* ------------------------------------------------------------------ */}
      {vista === "adminReservas" && (
        /* 📂 Llamamos a la gestión de reservas Admin: src/components/GestionReservasAdmin.jsx */
        <GestionReservasAdmin
          reservasAdmin={reservasAdmin}
          reservasAdminFiltradas={reservasAdminFiltradas}
          busquedaReserva={busquedaReserva}
          setBusquedaReserva={setBusquedaReserva}
          filtroEstado={filtroEstado}
          setFiltroEstado={setFiltroEstado}
          handleEntregar={handleEntregar}
          handleDevolver={handleDevolver}
        />
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 5. PESTAÑA: "PERFIL" (Ajustes de cuenta de usuario)               */}
      {/* ------------------------------------------------------------------ */}
      {vista === "perfil" && <Perfil />}

    </main>
  );
}