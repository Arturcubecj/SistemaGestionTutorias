import { useState, useEffect, useCallback } from "react";
import Modal from "../Modal";
import FormularioDocente from "./academica/docentes/FormularioDocente";
import EliminarDocente from "./academica/docentes/EliminarDocente";
import { obtenerDocentes, crearDocente, actualizarDocente, eliminarDocente } from "../../lib/api";

const formVacio = { doc_cedula: "", doc_nombres: "", doc_apellidos: "", doc_correo: "", doc_telefono: "" };

export default function DocentesPage() {
  const [docentes, setDocentes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(null);
  const [seleccionado, setSeleccionado] = useState(null);
  const [formData, setFormData] = useState(formVacio);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true); setError("");
    try { setDocentes(await obtenerDocentes()); }
    catch { setError("No se pudieron cargar los docentes."); } finally { setCargando(false); }
  }, []);
  useEffect(() => { cargar(); }, [cargar]);

  const filtradas = docentes.filter((d) =>
    (`${d.doc_nombres} ${d.doc_apellidos}`).toLowerCase().includes(busqueda.toLowerCase()) ||
    (d.doc_cedula || "").includes(busqueda));

  const abrirCrear = () => { setFormData(formVacio); setError(""); setModalAbierto("crear"); };
  const abrirEditar = (d) => { setSeleccionado(d);
    setFormData({ doc_cedula: d.doc_cedula, doc_nombres: d.doc_nombres, doc_apellidos: d.doc_apellidos, doc_correo: d.doc_correo, doc_telefono: d.doc_telefono || "" });
    setError(""); setModalAbierto("editar"); };
  const abrirEliminar = (d) => { setSeleccionado(d); setModalAbierto("eliminar"); };
  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); setFormData(formVacio); };
  const manejarCambio = (e) => { const { name, value } = e.target; setFormData((p) => ({ ...p, [name]: value })); };

  const manejarCrear = async (e) => { e.preventDefault();
    const res = await crearDocente(formData);
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo crear."); };
  const manejarEditar = async (e) => { e.preventDefault();
    const res = await actualizarDocente({ doc_id: seleccionado.doc_id, ...formData });
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo actualizar."); };
  const manejarEliminar = async () => { const res = await eliminarDocente(seleccionado.doc_id);
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo eliminar."); };

  return (
    <div className="dashboard-layout"><div className="dashboard-viewport"><main className="main-content-body">
      <div className="facultades-header">
        <div><h2 className="facultades-title">Docentes</h2><p className="facultades-subtitle">Gestión de docentes tutores.</p></div>
        <button onClick={abrirCrear} className="btn-nueva-facultad"><i className="bi bi-plus-lg"></i> Nuevo Docente</button>
      </div>
      <div className="facultades-search-container"><div className="facultades-search-box"><i className="bi bi-search"></i>
        <input type="text" className="facultades-search-input" placeholder="Buscar docente..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} /></div></div>
      {error && <div className="facultades-empty" style={{ color: "#dc2626" }}>{error}</div>}
      <div className="facultades-table-wrapper"><table className="facultades-table">
        <thead><tr style={{ background: "#f1f5f9" }}>{["#", "Cédula", "Nombres", "Apellidos", "Correo", "Teléfono", "Acciones"].map((h) => (
          <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "#475569", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>))}</tr></thead>
        <tbody>
          {cargando ? (<tr><td colSpan={7} className="facultades-empty">Cargando...</td></tr>)
          : filtradas.length > 0 ? (filtradas.map((d, i) => (
            <tr key={d.doc_id} style={{ borderTop: "1px solid #f1f5f9" }}>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{i + 1}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{d.doc_cedula}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{d.doc_nombres}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{d.doc_apellidos}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{d.doc_correo}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{d.doc_telefono || "-"}</td>
              <td style={{ padding: "14px 16px" }}><div className="acciones-container">
                <button onClick={() => abrirEditar(d)} title="Editar" className="btn-icon btn-editar"><i className="bi bi-pencil"></i></button>
                <button onClick={() => abrirEliminar(d)} title="Eliminar" className="btn-icon btn-eliminar"><i className="bi bi-trash"></i></button>
              </div></td>
            </tr>))) : (<tr><td colSpan={7} className="facultades-empty">No se encontraron docentes.</td></tr>)}
        </tbody>
      </table></div>
    </main></div>
    <Modal isOpen={modalAbierto === "crear"} onClose={cerrarModal} titulo="Nuevo Docente">
      <FormularioDocente formData={formData} onChange={manejarCambio} onSubmit={manejarCrear} onCancelar={cerrarModal} textoBoton="Guardar" /></Modal>
    <Modal isOpen={modalAbierto === "editar"} onClose={cerrarModal} titulo="Editar Docente">
      <FormularioDocente formData={formData} onChange={manejarCambio} onSubmit={manejarEditar} onCancelar={cerrarModal} textoBoton="Guardar Cambios" /></Modal>
    <Modal isOpen={modalAbierto === "eliminar"} onClose={cerrarModal} titulo="Eliminar Docente">
      <EliminarDocente docente={seleccionado} onConfirmar={manejarEliminar} onCancelar={cerrarModal} /></Modal>
    </div>
  );
}
