import { useState, useEffect, useCallback } from "react";
import Modal from "../Modal";
import FormularioPeriodo from "./academica/periodos/FormularioPeriodo";
import EliminarPeriodo from "./academica/periodos/EliminarPeriodo";
import { obtenerPeriodos, crearPeriodo, actualizarPeriodo, eliminarPeriodo } from "../../lib/api";

const formVacio = { prd_name: "", prd_fecha_inicio: "", prd_fecha_fin: "", prd_activo: "true" };

export default function PeriodosPage() {
  const [periodos, setPeriodos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(null);
  const [seleccionado, setSeleccionado] = useState(null);
  const [formData, setFormData] = useState(formVacio);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true); setError("");
    try { setPeriodos(await obtenerPeriodos()); }
    catch { setError("No se pudieron cargar los periodos."); } finally { setCargando(false); }
  }, []);
  useEffect(() => { cargar(); }, [cargar]);

  const filtradas = periodos.filter((p) => (p.prd_name || "").toLowerCase().includes(busqueda.toLowerCase()));

  const abrirCrear = () => { setFormData(formVacio); setError(""); setModalAbierto("crear"); };
  const abrirEditar = (p) => { setSeleccionado(p);
    setFormData({ prd_name: p.prd_name, prd_fecha_inicio: (p.prd_fecha_inicio || "").substring(0,10), prd_fecha_fin: (p.prd_fecha_fin || "").substring(0,10), prd_activo: String(p.prd_activo) });
    setError(""); setModalAbierto("editar"); };
  const abrirEliminar = (p) => { setSeleccionado(p); setModalAbierto("eliminar"); };
  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); setFormData(formVacio); };
  const manejarCambio = (e) => { const { name, value } = e.target; setFormData((pr) => ({ ...pr, [name]: value })); };

  const manejarCrear = async (e) => { e.preventDefault();
    const res = await crearPeriodo({ ...formData, prd_activo: formData.prd_activo === "true" });
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo crear."); };
  const manejarEditar = async (e) => { e.preventDefault();
    const res = await actualizarPeriodo({ prd_id: seleccionado.prd_id, ...formData, prd_activo: formData.prd_activo === "true" });
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo actualizar."); };
  const manejarEliminar = async () => { const res = await eliminarPeriodo(seleccionado.prd_id);
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo eliminar."); };

  return (
    <div className="dashboard-layout"><div className="dashboard-viewport"><main className="main-content-body">
      <div className="facultades-header">
        <div><h2 className="facultades-title">Periodos Académicos</h2><p className="facultades-subtitle">Gestión de periodos lectivos.</p></div>
        <button onClick={abrirCrear} className="btn-nueva-facultad"><i className="bi bi-plus-lg"></i> Nuevo Periodo</button>
      </div>
      <div className="facultades-search-container"><div className="facultades-search-box"><i className="bi bi-search"></i>
        <input type="text" className="facultades-search-input" placeholder="Buscar periodo..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} /></div></div>
      {error && <div className="facultades-empty" style={{ color: "#dc2626" }}>{error}</div>}
      <div className="facultades-table-wrapper"><table className="facultades-table">
        <thead><tr style={{ background: "#f1f5f9" }}>{["#", "Nombre", "Inicio", "Fin", "Estado", "Acciones"].map((h) => (
          <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "#475569", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>))}</tr></thead>
        <tbody>
          {cargando ? (<tr><td colSpan={6} className="facultades-empty">Cargando...</td></tr>)
          : filtradas.length > 0 ? (filtradas.map((p, i) => (
            <tr key={p.prd_id} style={{ borderTop: "1px solid #f1f5f9" }}>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{i + 1}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{p.prd_name}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{(p.prd_fecha_inicio || "").substring(0,10)}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{(p.prd_fecha_fin || "").substring(0,10)}</td>
              <td style={{ padding: "14px 16px" }}>
                <span className={`estado-badge ${p.prd_activo ? "estado-activo" : "estado-inactivo"}`}>{p.prd_activo ? "Activo" : "Inactivo"}</span>
              </td>
              <td style={{ padding: "14px 16px" }}><div className="acciones-container">
                <button onClick={() => abrirEditar(p)} title="Editar" className="btn-icon btn-editar"><i className="bi bi-pencil"></i></button>
                <button onClick={() => abrirEliminar(p)} title="Eliminar" className="btn-icon btn-eliminar"><i className="bi bi-trash"></i></button>
              </div></td>
            </tr>))) : (<tr><td colSpan={6} className="facultades-empty">No se encontraron periodos.</td></tr>)}
        </tbody>
      </table></div>
    </main></div>
    <Modal isOpen={modalAbierto === "crear"} onClose={cerrarModal} titulo="Nuevo Periodo">
      <FormularioPeriodo formData={formData} onChange={manejarCambio} onSubmit={manejarCrear} onCancelar={cerrarModal} textoBoton="Guardar" /></Modal>
    <Modal isOpen={modalAbierto === "editar"} onClose={cerrarModal} titulo="Editar Periodo">
      <FormularioPeriodo formData={formData} onChange={manejarCambio} onSubmit={manejarEditar} onCancelar={cerrarModal} textoBoton="Guardar Cambios" /></Modal>
    <Modal isOpen={modalAbierto === "eliminar"} onClose={cerrarModal} titulo="Eliminar Periodo">
      <EliminarPeriodo periodo={seleccionado} onConfirmar={manejarEliminar} onCancelar={cerrarModal} /></Modal>
    </div>
  );
}
