import { useState, useEffect, useCallback } from 'react';
import Modal from '../Modal';
import DetalleTutoriaCoord from './supervisar/DetalleTutoriaCoord';
import CambiarEstado from './supervisar/CambiarEstado';
import SeguimientoCaso from './supervisar/SeguimientoCaso';
import SolicitudesEscaladas from './supervisar/SolicitudesEscaladas';
import { obtenerTutorias, cambiarEstadoTutoria, asignarDocente, obtenerDocentes, estadoBonito } from '../../lib/api';

// Estados tal como los maneja el backend (MAYUSCULAS) con su etiqueta visible.
const ESTADOS = [
  { valor: 'Todos', texto: 'Todos' },
  { valor: 'SOLICITADA', texto: 'Solicitada' },
  { valor: 'PENDIENTE', texto: 'Pendiente' },
  { valor: 'CONFIRMADA', texto: 'Confirmada' },
  { valor: 'ATENDIDA', texto: 'Atendida' },
  { valor: 'CANCELADA', texto: 'Cancelada' },
  { valor: 'NO_ASISTIDA', texto: 'No asistida' },
];

const estadoBadgeClass: Record<string, string> = {
  SOLICITADA: 'badge-estado--solicitada',
  PENDIENTE: 'badge-estado--pendiente',
  CONFIRMADA: 'badge-estado--confirmada',
  ATENDIDA: 'badge-estado--atendida',
  CANCELADA: 'badge-estado--cancelada',
  NO_ASISTIDA: 'badge-estado--no-asistida',
};

const estadoFiltroClass: Record<string, string> = {
  Todos: 'active--todos',
  SOLICITADA: 'active--solicitada',
  PENDIENTE: 'active--pendiente',
  CONFIRMADA: 'active--confirmada',
  ATENDIDA: 'active--atendida',
  CANCELADA: 'active--cancelada',
  NO_ASISTIDA: 'active--no-asistida',
};

export default function SupervisarTutoriasCoordinador({ onVolver }: { onVolver: () => void }) {
  const [tutorias, setTutorias] = useState<any[]>([]);
  const [docentes, setDocentes] = useState<any[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  const [modalAbierto, setModalAbierto] = useState<string | null>(null);
  const [seleccionado, setSeleccionado] = useState<any>(null);
  const [cargando, setCargando] = useState(true);

  const cargar = useCallback(async () => {
    setCargando(true);
    const [tuts, docs] = await Promise.all([obtenerTutorias(), obtenerDocentes()]);
    setTutorias(tuts);
    setDocentes(docs);
    setCargando(false);
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const tutoriasFiltradas = tutorias.filter((t) => {
    const coincideBusqueda =
      (t.estudiante || '').toLowerCase().includes(busqueda.toLowerCase()) ||
      (t.docente || '').toLowerCase().includes(busqueda.toLowerCase()) ||
      (t.asignatura || '').toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = filtroEstado === 'Todos' || t.tut_estado === filtroEstado;
    return coincideBusqueda && coincideEstado;
  });

  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); };
  const abrirDetalle = (t: any) => { setSeleccionado(t); setModalAbierto("detalle"); };
  const abrirCambiarEstado = (t: any) => { setSeleccionado(t); setModalAbierto('cambiarEstado'); };

  const manejarCambioEstado = async (nuevoEstado: string, nuevoDocenteId: number | null) => {
    if (nuevoDocenteId && nuevoDocenteId !== seleccionado.tut_docente_id) {
      const resDoc = await asignarDocente(seleccionado.tut_id, nuevoDocenteId);
      if (!resDoc.result) { alert(resDoc.message || 'No se pudo reasignar el docente.'); return; }
    }
    if (nuevoEstado === seleccionado.tut_estado) { cerrarModal(); cargar(); return; }
    const res = await cambiarEstadoTutoria(seleccionado.tut_id, nuevoEstado);
    if (res.result) { cerrarModal(); cargar(); }
    else alert(res.message || 'No se pudo cambiar el estado.');
  };

  return (
    <div>
      <div className="superv-header">
        <div>
          <h2 className="superv-title">Supervisar Tutorías</h2>
          <p className="superv-subtitle">Seguimiento y control de tutorías académicas.</p>
        </div>
        <div className="superv-header-actions">
          <button className="btn-ia" onClick={() => setModalAbierto('escaladas')}>
            <i className="bi bi-cpu"></i> Solicitudes IA
          </button>
          <button className="btn-seguimiento" onClick={() => setModalAbierto('seguimiento')}>
            <i className="bi bi-journal-text"></i> Seguimiento de casos
          </button>
          <button className="btn-volver" onClick={onVolver}>
            <i className="bi bi-arrow-left"></i> Volver
          </button>
        </div>
      </div>

      <div className="superv-toolbar">
        <div className="filtros-estado">
          {ESTADOS.map((e) => (
            <button
              key={e.valor}
              onClick={() => setFiltroEstado(e.valor)}
              className={`filtro-estado-btn ${filtroEstado === e.valor ? estadoFiltroClass[e.valor] : ''}`}
            >
              {e.texto}
            </button>
          ))}
        </div>
        <div className="search-box">
          <i className="bi bi-search"></i>
          <input type="text" placeholder="Buscar tutoría..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} className="search-input" />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="report-table">
          <thead>
            <tr>
              {['#', 'Estudiante', 'Docente', 'Asignatura', 'Fecha', 'Hora', 'Modalidad', 'Estado', 'Acciones'].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cargando ? (
              <tr className="empty-row"><td colSpan={9}>Cargando...</td></tr>
            ) : tutoriasFiltradas.length > 0 ? (
              tutoriasFiltradas.map((t, i) => (
                <tr key={t.tut_id}>
                  <td>{i + 1}</td>
                  <td className="td-bold">{t.estudiante}</td>
                  <td>{t.docente || 'No asignado'}</td>
                  <td>{t.asignatura}</td>
                  <td>{t.tut_fecha}</td>
                  <td>{t.tut_hora_inicio}</td>
                  <td><span className="badge badge-tipo--individual">{t.tut_modalidad}</span></td>
                  <td><span className={`badge ${estadoBadgeClass[t.tut_estado] || ''}`}>{estadoBonito(t.tut_estado)}</span></td>
                  <td>
                    <div className="acciones-cell">
                      <button className="btn-accion btn-accion--ver" title="Ver detalle" onClick={() => abrirDetalle(t)}>
                        <i className="bi bi-eye"></i>
                      </button>
                      <button className="btn-accion btn-accion--estado" title="Cambiar estado" onClick={() => abrirCambiarEstado(t)}>
                        <i className="bi bi-arrow-left-right"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr className="empty-row"><td colSpan={9}>No se encontraron tutorías.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalAbierto === 'detalle'} onClose={cerrarModal} titulo="Detalle de Tutoría">
        <DetalleTutoriaCoord tutoria={seleccionado} onCerrar={cerrarModal} />
      </Modal>

      <Modal isOpen={modalAbierto === 'cambiarEstado'} onClose={cerrarModal} titulo="Cambiar Estado">
        <CambiarEstado tutoria={seleccionado} docentes={docentes} onConfirmar={manejarCambioEstado} onCancelar={cerrarModal} />
      </Modal>

      <Modal isOpen={modalAbierto === 'seguimiento'} onClose={cerrarModal} titulo="Seguimiento de Casos">
        <SeguimientoCaso onCerrar={cerrarModal} />
      </Modal>

      <Modal isOpen={modalAbierto === 'escaladas'} onClose={cerrarModal} titulo="Solicitudes Escaladas por IA">
        <SolicitudesEscaladas onCerrar={cerrarModal} />
      </Modal>
    </div>
  );
}
