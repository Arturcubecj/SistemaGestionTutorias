import { useState, useEffect, useCallback } from "react";
import Modal from "../Modal";
import FormularioFacultad from "./academica/facultades/FormularioFacultad";
import EliminarFacultad from "./academica/facultades/EliminarFacultad";
import {
  obtenerFacultades, crearFacultad, actualizarFacultad, eliminarFacultad,
} from "../../lib/api";

const formVacio = { fac_name: "", fac_description: "" };

export default function FacultadesPage() {
  const [facultades, setFacultades] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(null);
  const [seleccionado, setSeleccionado] = useState(null);
  const [formData, setFormData] = useState(formVacio);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true);
    setError("");
    try {
      setFacultades(await obtenerFacultades());
    } catch {
      setError("No se pudieron cargar las facultades.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const facultadesFiltradas = facultades.filter(
    (f) =>
      (f.fac_name || "").toLowerCase().includes(busqueda.toLowerCase()) ||
      (f.fac_description || "").toLowerCase().includes(busqueda.toLowerCase())
  );

  const abrirCrear = () => { setFormData(formVacio); setError(""); setModalAbierto("crear"); };
  const abrirEditar = (f) => {
    setSeleccionado(f);
    setFormData({ fac_name: f.fac_name, fac_description: f.fac_description });
    setError("");
    setModalAbierto("editar");
  };
  const abrirEliminar = (f) => { setSeleccionado(f); setModalAbierto("eliminar"); };
  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); setFormData(formVacio); };

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const manejarCrear = async (e) => {
    e.preventDefault();
    const res = await crearFacultad(formData);
    if (res.result) { cerrarModal(); cargar(); }
    else setError(res.message || "No se pudo crear la facultad.");
  };

  const manejarEditar = async (e) => {
    e.preventDefault();
    const res = await actualizarFacultad({ fac_id: seleccionado.fac_id, ...formData });
    if (res.result) { cerrarModal(); cargar(); }
    else setError(res.message || "No se pudo actualizar la facultad.");
  };

  const manejarEliminar = async () => {
    const res = await eliminarFacultad(seleccionado.fac_id);
    if (res.result) { cerrarModal(); cargar(); }
    else setError(res.message || "No se pudo eliminar la facultad.");
  };

  return (
    <div className="dashboard-layout">
      <div className="dashboard-viewport">
        <main className="main-content-body">
          <div className="facultades-header">
            <div>
              <h2 className="facultades-title">Facultades</h2>
              <p className="facultades-subtitle">Gestión de facultades registradas en el sistema.</p>
            </div>
            <button onClick={abrirCrear} className="btn-nueva-facultad">
              <i className="bi bi-plus-lg"></i> Nueva Facultad
            </button>
          </div>

          <div className="facultades-search-container">
            <div className="facultades-search-box">
              <i className="bi bi-search"></i>
              <input type="text" className="facultades-search-input"
                placeholder="Buscar facultad..." value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)} />
            </div>
          </div>

          {error && <div className="facultades-empty" style={{ color: "#dc2626" }}>{error}</div>}

          <div className="facultades-table-wrapper">
            <table className="facultades-table">
              <thead>
                <tr style={{ background: "#f1f5f9" }}>
                  {["#", "Nombre", "Descripción", "Acciones"].map((h) => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600,
                      color: "#475569", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cargando ? (
                  <tr><td colSpan={4} className="facultades-empty">Cargando...</td></tr>
                ) : facultadesFiltradas.length > 0 ? (
                  facultadesFiltradas.map((f, i) => (
                    <tr key={f.fac_id} style={{ borderTop: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "14px 16px", color: "#334155" }}>{i + 1}</td>
                      <td style={{ padding: "14px 16px", color: "#334155" }}>{f.fac_name}</td>
                      <td style={{ padding: "14px 16px", color: "#334155" }}>{f.fac_description}</td>
                      <td style={{ padding: "14px 16px" }}>
                        <div className="acciones-container">
                          <button onClick={() => abrirEditar(f)} title="Editar" className="btn-icon btn-editar">
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button onClick={() => abrirEliminar(f)} title="Eliminar" className="btn-icon btn-eliminar">
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan={4} className="facultades-empty">No se encontraron facultades.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      <Modal isOpen={modalAbierto === "crear"} onClose={cerrarModal} titulo="Nueva Facultad">
        <FormularioFacultad formData={formData} onChange={manejarCambio}
          onSubmit={manejarCrear} onCancelar={cerrarModal} textoBoton="Guardar" />
      </Modal>

      <Modal isOpen={modalAbierto === "editar"} onClose={cerrarModal} titulo="Editar Facultad">
        <FormularioFacultad formData={formData} onChange={manejarCambio}
          onSubmit={manejarEditar} onCancelar={cerrarModal} textoBoton="Guardar Cambios" />
      </Modal>

      <Modal isOpen={modalAbierto === "eliminar"} onClose={cerrarModal} titulo="Eliminar Facultad">
        <EliminarFacultad facultad={seleccionado} onConfirmar={manejarEliminar} onCancelar={cerrarModal} />
      </Modal>
    </div>
  );
}
