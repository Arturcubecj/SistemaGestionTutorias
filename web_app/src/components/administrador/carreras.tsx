import { useState, useEffect, useCallback } from "react";
import Modal from "../Modal";
import FormularioCarrera from "./academica/carreras/FormularioCarrera";
import EliminarCarrera from "./academica/carreras/EliminarCarrera";
import {
  obtenerCarreras, crearCarrera, actualizarCarrera, eliminarCarrera, obtenerFacultades,
} from "../../lib/api";

const formVacio = { car_name: "", car_description: "", car_facultad_id: "" };

export default function CarrerasPage() {
  const [carreras, setCarreras] = useState([]);
  const [facultades, setFacultades] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(null);
  const [seleccionado, setSeleccionado] = useState(null);
  const [formData, setFormData] = useState(formVacio);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true); setError("");
    try {
      const [c, f] = await Promise.all([obtenerCarreras(), obtenerFacultades()]);
      setCarreras(c); setFacultades(f);
    } catch { setError("No se pudieron cargar las carreras."); }
    finally { setCargando(false); }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const nombreFacultad = (id) => facultades.find((f) => f.fac_id === id)?.fac_name || "-";
  const filtradas = carreras.filter((c) => (c.car_name || "").toLowerCase().includes(busqueda.toLowerCase()));

  const abrirCrear = () => { setFormData(formVacio); setError(""); setModalAbierto("crear"); };
  const abrirEditar = (c) => {
    setSeleccionado(c);
    setFormData({ car_name: c.car_name, car_description: c.car_description, car_facultad_id: c.car_facultad_id });
    setError(""); setModalAbierto("editar");
  };
  const abrirEliminar = (c) => { setSeleccionado(c); setModalAbierto("eliminar"); };
  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); setFormData(formVacio); };
  const manejarCambio = (e) => { const { name, value } = e.target; setFormData((p) => ({ ...p, [name]: value })); };

  const manejarCrear = async (e) => {
    e.preventDefault();
    const res = await crearCarrera({ ...formData, car_facultad_id: Number(formData.car_facultad_id) });
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo crear.");
  };
  const manejarEditar = async (e) => {
    e.preventDefault();
    const res = await actualizarCarrera({ car_id: seleccionado.car_id, ...formData, car_facultad_id: Number(formData.car_facultad_id) });
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo actualizar.");
  };
  const manejarEliminar = async () => {
    const res = await eliminarCarrera(seleccionado.car_id);
    if (res.result) { cerrarModal(); cargar(); } else setError(res.message || "No se pudo eliminar.");
  };

  return (
    <div className="dashboard-layout">
      <div className="dashboard-viewport">
        <main className="main-content-body">
          <div className="facultades-header">
            <div>
              <h2 className="facultades-title">Carreras</h2>
              <p className="facultades-subtitle">Gestión de carreras por facultad.</p>
            </div>
            <button onClick={abrirCrear} className="btn-nueva-facultad"><i className="bi bi-plus-lg"></i> Nueva Carrera</button>
          </div>
          <div className="facultades-search-container">
            <div className="facultades-search-box">
              <i className="bi bi-search"></i>
              <input type="text" className="facultades-search-input" placeholder="Buscar carrera..."
                value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
            </div>
          </div>
          {error && <div className="facultades-empty" style={{ color: "#dc2626" }}>{error}</div>}
          <div className="facultades-table-wrapper">
            <table className="facultades-table">
              <thead>
                <tr style={{ background: "#f1f5f9" }}>
                  {["#", "Nombre", "Facultad", "Descripción", "Acciones"].map((h) => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "#475569", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cargando ? (
                  <tr><td colSpan={5} className="facultades-empty">Cargando...</td></tr>
                ) : filtradas.length > 0 ? (
                  filtradas.map((c, i) => (
                    <tr key={c.car_id} style={{ borderTop: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "14px 16px", color: "#334155" }}>{i + 1}</td>
                      <td style={{ padding: "14px 16px", color: "#334155" }}>{c.car_name}</td>
                      <td style={{ padding: "14px 16px", color: "#334155" }}>{c.fac_name || nombreFacultad(c.car_facultad_id)}</td>
                      <td style={{ padding: "14px 16px", color: "#334155" }}>{c.car_description}</td>
                      <td style={{ padding: "14px 16px" }}>
                        <div className="acciones-container">
                          <button onClick={() => abrirEditar(c)} title="Editar" className="btn-icon btn-editar"><i className="bi bi-pencil"></i></button>
                          <button onClick={() => abrirEliminar(c)} title="Eliminar" className="btn-icon btn-eliminar"><i className="bi bi-trash"></i></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan={5} className="facultades-empty">No se encontraron carreras.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
      <Modal isOpen={modalAbierto === "crear"} onClose={cerrarModal} titulo="Nueva Carrera">
        <FormularioCarrera formData={formData} onChange={manejarCambio} onSubmit={manejarCrear} onCancelar={cerrarModal} textoBoton="Guardar" facultades={facultades} />
      </Modal>
      <Modal isOpen={modalAbierto === "editar"} onClose={cerrarModal} titulo="Editar Carrera">
        <FormularioCarrera formData={formData} onChange={manejarCambio} onSubmit={manejarEditar} onCancelar={cerrarModal} textoBoton="Guardar Cambios" facultades={facultades} />
      </Modal>
      <Modal isOpen={modalAbierto === "eliminar"} onClose={cerrarModal} titulo="Eliminar Carrera">
        <EliminarCarrera carrera={seleccionado} onConfirmar={manejarEliminar} onCancelar={cerrarModal} />
      </Modal>
    </div>
  );
}
