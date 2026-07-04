import { useState, useEffect, useCallback } from "react";
import Modal from "../Modal";
import FormularioParalelo from "./academica/cursos/FormularioParalelo";
import EliminarParalelo from "./academica/cursos/EliminarParalelo";
import {
  obtenerParalelos, crearParalelo, actualizarParalelo, eliminarParalelo,
  obtenerAsignaturas, obtenerPeriodos, obtenerDocentes,
} from "../../lib/api";

const formVacio = { par_name: "", par_asignatura_id: "", par_periodo_id: "", par_docente_id: "" };

export default function ParalelosPage() {
  const [paralelos, setParalelos] = useState([]);
  const [asignaturas, setAsignaturas] = useState([]);
  const [periodos, setPeriodos] = useState([]);
  const [docentes, setDocentes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(null);
  const [seleccionado, setSeleccionado] = useState(null);
  const [formData, setFormData] = useState(formVacio);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true); setError("");
    try {
      const [p, a, pe, d] = await Promise.all([obtenerParalelos(), obtenerAsignaturas(), obtenerPeriodos(), obtenerDocentes()]);
      setParalelos(p); setAsignaturas(a); setPeriodos(pe); setDocentes(d);
    } catch { setError("No se pudieron cargar los paralelos."); } finally { setCargando(false); }
  }, []);
  useEffect(() => { cargar(); }, [cargar]);

  const nombreAsignatura = (id) => { const a = asignaturas.find((x) => x.asi_id === id); return a ? `${a.asi_codigo} - ${a.asi_name}` : "-"; };
  const nombrePeriodo = (id) => periodos.find((x) => x.prd_id === id)?.prd_name || "-";
  const nombreDocente = (id) => { const d = docentes.find((x) => x.doc_id === id); return d ? `${d.doc_nombres} ${d.doc_apellidos}` : "-"; };
  const filtradas = paralelos.filter((p) => (p.par_name || "").toLowerCase().includes(busqueda.toLowerCase()));

  const abrirCrear = () => { setFormData(formVacio); setError(""); setModalAbierto("crear"); };
  const abrirEditar = (p) => { setSeleccionado(p);
    setFormData({ par_name: p.par_name, par_asignatura_id: p.par_asignatura_id, par_periodo_id: p.par_periodo_id, par_docente_id: p.par_docente_id });
    setError(""); setModalAbierto("editar"); };
  const abrirEliminar = (p) => { setSeleccionado(p); setModalAbierto("eliminar"); };
  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); setFormData(formVacio); };
  const manejarCambio = (e) => { const { name, value } = e.target; setFormData((pr) => ({ ...pr, [name]: value })); };

  const construirBody = () => ({ par_name: formData.par_name, par_asignatura_id: Number(formData.par_asignatura_id), par_periodo_id: Number(formData.par_periodo_id), par_docente_id: Number(formData.par_docente_id) });
  const manejarCrear = async (e) => { e.preventDefault();
    const res = await crearParalelo(construirBody());
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo crear."); };
  const manejarEditar = async (e) => { e.preventDefault();
    const res = await actualizarParalelo({ par_id: seleccionado.par_id, ...construirBody() });
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo actualizar."); };
  const manejarEliminar = async () => { const res = await eliminarParalelo(seleccionado.par_id);
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo eliminar."); };

  return (
    <div className="dashboard-layout"><div className="dashboard-viewport"><main className="main-content-body">
      <div className="facultades-header">
        <div><h2 className="facultades-title">Paralelos / Cursos</h2><p className="facultades-subtitle">Gestión de paralelos por asignatura, periodo y docente.</p></div>
        <button onClick={abrirCrear} className="btn-nueva-facultad"><i className="bi bi-plus-lg"></i> Nuevo Paralelo</button>
      </div>
      <div className="facultades-search-container"><div className="facultades-search-box"><i className="bi bi-search"></i>
        <input type="text" className="facultades-search-input" placeholder="Buscar paralelo..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} /></div></div>
      {error && <div className="facultades-empty" style={{ color: "#dc2626" }}>{error}</div>}
      <div className="facultades-table-wrapper"><table className="facultades-table">
        <thead><tr style={{ background: "#f1f5f9" }}>{["#", "Paralelo", "Asignatura", "Periodo", "Docente", "Acciones"].map((h) => (
          <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "#475569", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>))}</tr></thead>
        <tbody>
          {cargando ? (<tr><td colSpan={6} className="facultades-empty">Cargando...</td></tr>)
          : filtradas.length > 0 ? (filtradas.map((p, i) => (
            <tr key={p.par_id} style={{ borderTop: "1px solid #f1f5f9" }}>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{i + 1}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{p.par_name}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{p.asi_name || nombreAsignatura(p.par_asignatura_id)}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{p.prd_name || nombrePeriodo(p.par_periodo_id)}</td>
              <td style={{ padding: "14px 16px", color: "#334155" }}>{p.docente || nombreDocente(p.par_docente_id)}</td>
              <td style={{ padding: "14px 16px" }}><div className="acciones-container">
                <button onClick={() => abrirEditar(p)} title="Editar" className="btn-icon btn-editar"><i className="bi bi-pencil"></i></button>
                <button onClick={() => abrirEliminar(p)} title="Eliminar" className="btn-icon btn-eliminar"><i className="bi bi-trash"></i></button>
              </div></td>
            </tr>))) : (<tr><td colSpan={6} className="facultades-empty">No se encontraron paralelos.</td></tr>)}
        </tbody>
      </table></div>
    </main></div>
    <Modal isOpen={modalAbierto === "crear"} onClose={cerrarModal} titulo="Nuevo Paralelo">
      <FormularioParalelo formData={formData} onChange={manejarCambio} onSubmit={manejarCrear} onCancelar={cerrarModal} textoBoton="Guardar" asignaturas={asignaturas} periodos={periodos} docentes={docentes} /></Modal>
    <Modal isOpen={modalAbierto === "editar"} onClose={cerrarModal} titulo="Editar Paralelo">
      <FormularioParalelo formData={formData} onChange={manejarCambio} onSubmit={manejarEditar} onCancelar={cerrarModal} textoBoton="Guardar Cambios" asignaturas={asignaturas} periodos={periodos} docentes={docentes} /></Modal>
    <Modal isOpen={modalAbierto === "eliminar"} onClose={cerrarModal} titulo="Eliminar Paralelo">
      <EliminarParalelo paralelo={seleccionado} onConfirmar={manejarEliminar} onCancelar={cerrarModal} /></Modal>
    </div>
  );
}
