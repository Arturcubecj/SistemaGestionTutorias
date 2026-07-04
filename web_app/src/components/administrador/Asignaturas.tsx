import { useState, useEffect, useCallback } from "react";
import Modal from "../Modal";
import FormularioAsignatura from "./academica/asignaturas/FormularioAsignatura";
import EliminarAsignatura from "./academica/asignaturas/EliminarAsignatura";
import { obtenerAsignaturas, crearAsignatura, actualizarAsignatura, eliminarAsignatura, obtenerCarreras } from "../../lib/api";

const formVacio = { asi_codigo: "", asi_name: "", asi_nivel: "", asi_carrera_id: "" };

export default function AsignaturasPage() {
  const [asignaturas, setAsignaturas] = useState([]);
  const [carreras, setCarreras] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(null);
  const [seleccionado, setSeleccionado] = useState(null);
  const [formData, setFormData] = useState(formVacio);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true); setError("");
    try { const [a, c] = await Promise.all([obtenerAsignaturas(), obtenerCarreras()]); setAsignaturas(a); setCarreras(c); }
    catch { setError("No se pudieron cargar las asignaturas."); } finally { setCargando(false); }
  }, []);
  useEffect(() => { cargar(); }, [cargar]);

  const nombreCarrera = (id) => carreras.find((c) => c.car_id === id)?.car_name || "-";
  const filtradas = asignaturas.filter((a) =>
    (a.asi_name || "").toLowerCase().includes(busqueda.toLowerCase()) ||
    (a.asi_codigo || "").toLowerCase().includes(busqueda.toLowerCase()));

  const abrirCrear = () => { setFormData(formVacio); setError(""); setModalAbierto("crear"); };
  const abrirEditar = (a) => { setSeleccionado(a); setFormData({ asi_codigo: a.asi_codigo, asi_name: a.asi_name, asi_nivel: a.asi_nivel, asi_carrera_id: a.asi_carrera_id }); setError(""); setModalAbierto("editar"); };
  const abrirEliminar = (a) => { setSeleccionado(a); setModalAbierto("eliminar"); };
  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); setFormData(formVacio); };
  const manejarCambio = (e) => { const { name, value } = e.target; setFormData((p) => ({ ...p, [name]: value })); };

  const manejarCrear = async (e) => { e.preventDefault();
    const res = await crearAsignatura({ ...formData, asi_nivel: Number(formData.asi_nivel), asi_carrera_id: Number(formData.asi_carrera_id) });
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo crear."); };
  const manejarEditar = async (e) => { e.preventDefault();
    const res = await actualizarAsignatura({ asi_id: seleccionado.asi_id, ...formData, asi_nivel: Number(formData.asi_nivel), asi_carrera_id: Number(formData.asi_carrera_id) });
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo actualizar."); };
  const manejarEliminar = async () => { const res = await eliminarAsignatura(seleccionado.asi_id);
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo eliminar."); };

  return (
    <div className="dashboard-layout"><div className="dashboard-viewport"><main className="main-content-body">
      <div className="facultades-header">
        <div><h2 className="facultades-title">Asignaturas</h2><p className="facultades-subtitle">Gestión de asignaturas por carrera.</p></div>
        <button onClick={abrirCrear} className="btn-nueva-facultad"><i className="bi bi-plus-lg"></i> Nueva Asignatura</button>
      </div>
      <div className="facultades-search-container"><div className="facultades-search-box"><i className="bi bi-search"></i>
        <input type="text" className="facultades-search-input" placeholder="Buscar asignatura..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} /></div></div>
      {error && <div className="facultades-empty" style={{ color: "#dc2626" }}>{error}</div>}
      <div className="facultades-table-wrapper"><table className="facultades-table">
        <thead><tr style={{ background: "#f1f5f9" }}>{["#", "Código", "Nombre", "Nivel", "Carrera", "Acciones"].map((h) => (
          <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "#475569", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>))}</tr></thead>
        <tbody>
          {cargando ? (<tr><td colSpan={6} className="facultades-empty">Cargando...</td></tr>)
          : filtradas.length > 0 ? (filtradas.map((a, i) => (
            <tr key={a.asi_id} style={{ borderTop: "1px solid #f1f5f9" }}>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{i + 1}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{a.asi_codigo}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{a.asi_name}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{a.asi_nivel}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{a.car_name || nombreCarrera(a.asi_carrera_id)}</td>
              <td style={{ padding: "14px 16px" }}><div className="acciones-container">
                <button onClick={() => abrirEditar(a)} title="Editar" className="btn-icon btn-editar"><i className="bi bi-pencil"></i></button>
                <button onClick={() => abrirEliminar(a)} title="Eliminar" className="btn-icon btn-eliminar"><i className="bi bi-trash"></i></button>
              </div></td>
            </tr>))) : (<tr><td colSpan={6} className="facultades-empty">No se encontraron asignaturas.</td></tr>)}
        </tbody>
      </table></div>
    </main></div>
    <Modal isOpen={modalAbierto === "crear"} onClose={cerrarModal} titulo="Nueva Asignatura">
      <FormularioAsignatura formData={formData} onChange={manejarCambio} onSubmit={manejarCrear} onCancelar={cerrarModal} textoBoton="Guardar" carreras={carreras} /></Modal>
    <Modal isOpen={modalAbierto === "editar"} onClose={cerrarModal} titulo="Editar Asignatura">
      <FormularioAsignatura formData={formData} onChange={manejarCambio} onSubmit={manejarEditar} onCancelar={cerrarModal} textoBoton="Guardar Cambios" carreras={carreras} /></Modal>
    <Modal isOpen={modalAbierto === "eliminar"} onClose={cerrarModal} titulo="Eliminar Asignatura">
      <EliminarAsignatura asignatura={seleccionado} onConfirmar={manejarEliminar} onCancelar={cerrarModal} /></Modal>
    </div>
  );
}
