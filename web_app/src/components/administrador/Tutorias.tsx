import { useState, useEffect, useCallback } from "react";
import Modal from "../Modal";
import EliminarTutoria from "./tutorias/supervicion/EliminarTutoria";
import DetalleTutoria from "./tutorias/supervicion/DetalleTutoria";
import { obtenerTutorias, cambiarEstadoTutoria, estadoBonito } from "../../lib/api";

const ESTADOS = [
  { valor: "Todos", texto: "Todos" },
  { valor: "SOLICITADA", texto: "Solicitada" },
  { valor: "PENDIENTE", texto: "Pendiente" },
  { valor: "CONFIRMADA", texto: "Confirmada" },
  { valor: "ATENDIDA", texto: "Atendida" },
  { valor: "CANCELADA", texto: "Cancelada" },
  { valor: "NO_ASISTIDA", texto: "No asistida" },
];

export default function SupervisarTutorias() {
  const [tutorias, setTutorias] = useState<any[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [modalAbierto, setModalAbierto] = useState<string | null>(null);
  const [seleccionado, setSeleccionado] = useState<any>(null);
  const [cargando, setCargando] = useState(true);

  const cargar = useCallback(async () => {
    setCargando(true);
    setTutorias(await obtenerTutorias());
    setCargando(false);
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const filtradas = tutorias.filter((t) => {
    const coincideBusqueda =
      (t.estudiante || "").toLowerCase().includes(busqueda.toLowerCase()) ||
      (t.docente || "").toLowerCase().includes(busqueda.toLowerCase()) ||
      (t.asignatura || "").toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = filtroEstado === "Todos" || t.tut_estado === filtroEstado;
    return coincideBusqueda && coincideEstado;
  });

  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); };
  const abrirDetalle = (t: any) => { setSeleccionado(t); setModalAbierto("detalle"); };
  const abrirEliminar = (t: any) => { setSeleccionado(t); setModalAbierto("eliminar"); };

  // "Eliminar" para el admin = cancelar la tutoría (borrado lógico vía cambio de estado)
  const confirmarEliminar = async () => {
    const res = await cambiarEstadoTutoria(seleccionado.tut_id, "CANCELADA");
    if (res.result) { cerrarModal(); cargar(); }
    else alert(res.message || "No se pudo cancelar la tutoría.");
  };

  return (
    <div>
      <div className="facultades-header">
        <div>
          <h2 className="facultades-title">Supervisión de Tutorías</h2>
          <p className="facultades-subtitle">Vista global de todas las tutorías del sistema.</p>
        </div>
      </div>

      <div className="superv-toolbar">
        <div className="filtros-estado">
          {ESTADOS.map((e) => (
            <button key={e.valor} onClick={() => setFiltroEstado(e.valor)}
              className={`filtro-estado-btn ${filtroEstado === e.valor ? "active--todos" : ""}`}>
              {e.texto}
            </button>
          ))}
        </div>
        <div className="search-box">
          <i className="bi bi-search"></i>
          <input type="text" placeholder="Buscar tutoría..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} className="search-input" />
        </div>
      </div>

      <div className="facultades-table-wrapper">
        <table className="facultades-table">
          <thead>
            <tr style={{ background: "#f1f5f9" }}>
              {["#", "Estudiante", "Docente", "Asignatura", "Fecha", "Hora", "Estado", "Acciones"].map((h) => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "#475569", fontSize: "0.82rem", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cargando ? (
              <tr><td colSpan={8} className="facultades-empty">Cargando...</td></tr>
            ) : filtradas.length > 0 ? (
              filtradas.map((t, i) => (
                <tr key={t.tut_id} style={{ borderTop: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "14px 16px" }}>{i + 1}</td>
                  <td style={{ padding: "14px 16px" }}>{t.estudiante}</td>
                  <td style={{ padding: "14px 16px" }}>{t.docente || "No asignado"}</td>
                  <td style={{ padding: "14px 16px" }}>{t.asignatura}</td>
                  <td style={{ padding: "14px 16px" }}>{t.tut_fecha}</td>
                  <td style={{ padding: "14px 16px" }}>{t.tut_hora_inicio}</td>
                  <td style={{ padding: "14px 16px" }}><span className="estado-badge">{estadoBonito(t.tut_estado)}</span></td>
                  <td style={{ padding: "14px 16px" }}>
                    <div className="acciones-container">
                      <button onClick={() => abrirDetalle(t)} title="Ver detalle" className="btn-icon btn-editar"><i className="bi bi-eye"></i></button>
                      <button onClick={() => abrirEliminar(t)} title="Cancelar" className="btn-icon btn-eliminar"><i className="bi bi-x-circle"></i></button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={8} className="facultades-empty">No se encontraron tutorías.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalAbierto === "detalle"} onClose={cerrarModal} titulo="Detalle de Tutoría">
        <DetalleTutoria tutoria={seleccionado} onCerrar={cerrarModal} />
      </Modal>

      <Modal isOpen={modalAbierto === "eliminar"} onClose={cerrarModal} titulo="Cancelar Tutoría">
        <EliminarTutoria tutoria={seleccionado} onConfirmar={confirmarEliminar} onCancelar={cerrarModal} />
      </Modal>
    </div>
  );
}
