import { useState } from 'react';
import Modal from '../Modal';
import { Tutoria } from '../../pages/dashboards/estudiante';
import { estadoBonito } from '../../lib/api';

interface HistorialProps {
  solicitudes?: Tutoria[];
  onCancelarSolicitud?: (id: number) => void;
}

export default function Historial({ solicitudes = [], onCancelarSolicitud }: HistorialProps) {
  const [filtroEstado, setFiltroEstado] = useState<string>('Todos');
  const [isModalDetalleOpen, setIsModalDetalleOpen] = useState<boolean>(false);
  const [tutoriaSeleccionada, setTutoriaSeleccionada] = useState<Tutoria | null>(null);

  const solicitudesFiltradas = solicitudes.filter((s) => {
    if (filtroEstado === 'Todos') return true;
    return s.tut_estado === filtroEstado;
  });

  const claseEstado = (estado: string): string => {
    switch (estado) {
      case 'SOLICITADA': return 'badge-solicitada';
      case 'PENDIENTE': return 'badge-pendiente';
      case 'CONFIRMADA': return 'badge-confirmada';
      case 'ATENDIDA': return 'badge-finalizada';
      case 'CANCELADA': return 'badge-cancelada';
      case 'NO_ASISTIDA': return 'badge-cancelada';
      default: return '';
    }
  };

  const abrirDetalle = (t: Tutoria) => { setTutoriaSeleccionada(t); setIsModalDetalleOpen(true); };
  const puedeCancelar = (estado: string) => estado === 'SOLICITADA' || estado === 'PENDIENTE';

  return (
    <div className="historial-container">
      <div className="facultades-header">
        <div>
          <h2 className="facultades-title">Historial de Tutorías</h2>
          <p className="facultades-subtitle">Todas tus solicitudes y su estado actual.</p>
        </div>
        <select className="form-control" style={{ maxWidth: 200 }} value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
          <option value="Todos">Todos los estados</option>
          <option value="SOLICITADA">Solicitada</option>
          <option value="PENDIENTE">Pendiente</option>
          <option value="CONFIRMADA">Confirmada</option>
          <option value="ATENDIDA">Atendida</option>
          <option value="CANCELADA">Cancelada</option>
          <option value="NO_ASISTIDA">No asistida</option>
        </select>
      </div>

      <div className="facultades-table-wrapper">
        <table className="facultades-table">
          <thead>
            <tr style={{ background: '#f1f5f9' }}>
              {['Asignatura', 'Tema', 'Fecha', 'Hora', 'Docente', 'Estado', 'Acciones'].map((h) => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#475569', fontSize: '0.82rem', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {solicitudesFiltradas.length > 0 ? (
              solicitudesFiltradas.map((t) => (
                <tr key={t.tut_id} style={{ borderTop: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '14px 16px' }}>{t.asignatura}</td>
                  <td style={{ padding: '14px 16px' }}>{t.tut_tema}</td>
                  <td style={{ padding: '14px 16px' }}>{t.tut_fecha}</td>
                  <td style={{ padding: '14px 16px' }}>{t.tut_hora_inicio} - {t.tut_hora_fin}</td>
                  <td style={{ padding: '14px 16px' }}>{t.docente || 'No asignado'}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span className={`estado-badge ${claseEstado(t.tut_estado)}`}>{estadoBonito(t.tut_estado)}</span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div className="acciones-container">
                      <button onClick={() => abrirDetalle(t)} title="Ver detalle" className="btn-icon btn-editar"><i className="bi bi-eye"></i></button>
                      {puedeCancelar(t.tut_estado) && onCancelarSolicitud && (
                        <button onClick={() => onCancelarSolicitud(t.tut_id)} title="Cancelar" className="btn-icon btn-eliminar"><i className="bi bi-x-circle"></i></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={7} className="facultades-empty">No tienes solicitudes con ese estado.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalDetalleOpen} onClose={() => setIsModalDetalleOpen(false)} titulo="Detalle de la Tutoría">
        {tutoriaSeleccionada && (
          <div className="detalle-tutoria">
            <p><strong>Asignatura:</strong> {tutoriaSeleccionada.asignatura}</p>
            <p><strong>Tema:</strong> {tutoriaSeleccionada.tut_tema}</p>
            <p><strong>Descripción:</strong> {tutoriaSeleccionada.tut_descripcion || '-'}</p>
            <p><strong>Fecha:</strong> {tutoriaSeleccionada.tut_fecha}</p>
            <p><strong>Horario:</strong> {tutoriaSeleccionada.tut_hora_inicio} - {tutoriaSeleccionada.tut_hora_fin}</p>
            <p><strong>Modalidad:</strong> {tutoriaSeleccionada.tut_modalidad}</p>
            <p><strong>Docente:</strong> {tutoriaSeleccionada.docente || 'No asignado'}</p>
            <p><strong>Estado:</strong> {estadoBonito(tutoriaSeleccionada.tut_estado)}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
