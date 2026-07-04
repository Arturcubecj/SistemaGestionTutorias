import { useState, useEffect, useCallback } from "react";
import Modal from "../Modal";
import FormularioEstudiante from "./academica/estudiantes/FormularioEstudiante";
import EliminarEstudiante from "./academica/estudiantes/EliminarEstudiante";
import { obtenerEstudiantes, crearEstudiante, actualizarEstudiante, eliminarEstudiante, obtenerCarreras } from "../../lib/api";

const formVacio = { est_cedula: "", est_nombres: "", est_apellidos: "", est_correo: "", est_telefono: "", est_carrera_id: "", est_nivel: "" };

export default function EstudiantesPage() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [carreras, setCarreras] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(null);
  const [seleccionado, setSeleccionado] = useState(null);
  const [formData, setFormData] = useState(formVacio);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true); setError("");
    try { const [e, c] = await Promise.all([obtenerEstudiantes(), obtenerCarreras()]); setEstudiantes(e); setCarreras(c); }
    catch { setError("No se pudieron cargar los estudiantes."); } finally { setCargando(false); }
  }, []);
  useEffect(() => { cargar(); }, [cargar]);

  const nombreCarrera = (id) => carreras.find((c) => c.car_id === id)?.car_name || "-";
  const filtradas = estudiantes.filter((e) =>
    (`${e.est_nombres} ${e.est_apellidos}`).toLowerCase().includes(busqueda.toLowerCase()) ||
    (e.est_cedula || "").includes(busqueda));

  const abrirCrear = () => { setFormData(formVacio); setError(""); setModalAbierto("crear"); };
  const abrirEditar = (e) => { setSeleccionado(e);
    setFormData({ est_cedula: e.est_cedula, est_nombres: e.est_nombres, est_apellidos: e.est_apellidos, est_correo: e.est_correo, est_telefono: e.est_telefono || "", est_carrera_id: e.est_carrera_id, est_nivel: e.est_nivel || "" });
    setError(""); setModalAbierto("editar"); };
  const abrirEliminar = (e) => { setSeleccionado(e); setModalAbierto("eliminar"); };
  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); setFormData(formVacio); };
  const manejarCambio = (ev) => { const { name, value } = ev.target; setFormData((p) => ({ ...p, [name]: value })); };

  const construirBody = () => ({ ...formData, est_carrera_id: Number(formData.est_carrera_id), est_nivel: formData.est_nivel ? Number(formData.est_nivel) : null });
  const manejarCrear = async (ev) => { ev.preventDefault();
    const res = await crearEstudiante(construirBody());
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo crear."); };
  const manejarEditar = async (ev) => { ev.preventDefault();
    const res = await actualizarEstudiante({ est_id: seleccionado.est_id, ...construirBody() });
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo actualizar."); };
  const manejarEliminar = async () => { const res = await eliminarEstudiante(seleccionado.est_id);
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo eliminar."); };

  return (
    <div className="dashboard-layout"><div className="dashboard-viewport"><main className="main-content-body">
      <div className="facultades-header">
        <div><h2 className="facultades-title">Estudiantes</h2><p className="facultades-subtitle">Gestión de estudiantes por carrera.</p></div>
        <button onClick={abrirCrear} className="btn-nueva-facultad"><i className="bi bi-plus-lg"></i> Nuevo Estudiante</button>
      </div>
      <div className="facultades-search-container"><div className="facultades-search-box"><i className="bi bi-search"></i>
        <input type="text" className="facultades-search-input" placeholder="Buscar estudiante..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} /></div></div>
      {error && <div className="facultades-empty" style={{ color: "#dc2626" }}>{error}</div>}
      <div className="facultades-table-wrapper"><table className="facultades-table">
        <thead><tr style={{ background: "#f1f5f9" }}>{["#", "Cédula", "Nombres", "Apellidos", "Carrera", "Nivel", "Acciones"].map((h) => (
          <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "#475569", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>))}</tr></thead>
        <tbody>
          {cargando ? (<tr><td colSpan={7} className="facultades-empty">Cargando...</td></tr>)
          : filtradas.length > 0 ? (filtradas.map((e, i) => (
            <tr key={e.est_id} style={{ borderTop: "1px solid #f1f5f9" }}>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{i + 1}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{e.est_cedula}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{e.est_nombres}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{e.est_apellidos}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{e.car_name || nombreCarrera(e.est_carrera_id)}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{e.est_nivel || "-"}</td>
              <td style={{ padding: "14px 16px" }}><div className="acciones-container">
                <button onClick={() => abrirEditar(e)} title="Editar" className="btn-icon btn-editar"><i className="bi bi-pencil"></i></button>
                <button onClick={() => abrirEliminar(e)} title="Eliminar" className="btn-icon btn-eliminar"><i className="bi bi-trash"></i></button>
              </div></td>
            </tr>))) : (<tr><td colSpan={7} className="facultades-empty">No se encontraron estudiantes.</td></tr>)}
        </tbody>
      </table></div>
    </main></div>
    <Modal isOpen={modalAbierto === "crear"} onClose={cerrarModal} titulo="Nuevo Estudiante">
      <FormularioEstudiante formData={formData} onChange={manejarCambio} onSubmit={manejarCrear} onCancelar={cerrarModal} textoBoton="Guardar" carreras={carreras} /></Modal>
    <Modal isOpen={modalAbierto === "editar"} onClose={cerrarModal} titulo="Editar Estudiante">
      <FormularioEstudiante formData={formData} onChange={manejarCambio} onSubmit={manejarEditar} onCancelar={cerrarModal} textoBoton="Guardar Cambios" carreras={carreras} /></Modal>
    <Modal isOpen={modalAbierto === "eliminar"} onClose={cerrarModal} titulo="Eliminar Estudiante">
      <EliminarEstudiante estudiante={seleccionado} onConfirmar={manejarEliminar} onCancelar={cerrarModal} /></Modal>
    </div>
  );
}
