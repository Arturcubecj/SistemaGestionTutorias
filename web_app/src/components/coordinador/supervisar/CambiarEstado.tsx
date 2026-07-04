import { useState } from 'react';
import { estadoBonito } from '../../../lib/api';

const estadosDisponibles = ['SOLICITADA', 'PENDIENTE', 'CONFIRMADA', 'ATENDIDA', 'CANCELADA', 'NO_ASISTIDA'];

const estadoBadgeClass: Record<string, string> = {
  SOLICITADA: 'badge-estado--solicitada',
  PENDIENTE: 'badge-estado--pendiente',
  CONFIRMADA: 'badge-estado--confirmada',
  ATENDIDA: 'badge-estado--atendida',
  CANCELADA: 'badge-estado--cancelada',
  NO_ASISTIDA: 'badge-estado--no-asistida',
};

export default function CambiarEstado({ tutoria, onConfirmar, onCancelar }: any) {
  const [nuevoEstado, setNuevoEstado] = useState(tutoria?.tut_estado || 'PENDIENTE');
  if (!tutoria) return null;

  return (
    <div className="cambiar-estado-wrapper">
      <div className="cambiar-estado-info">
        <div className="cambiar-estado-nombre">{tutoria.estudiante}</div>
        <div className="cambiar-estado-detalle">{tutoria.asignatura} — {tutoria.docente || 'No asignado'}</div>
        <div className="cambiar-estado-fecha">{tutoria.tut_fecha} a las {tutoria.tut_hora_inicio}</div>
      </div>

      <div className="estado-row">
        <span className="estado-row-label">Estado actual:</span>
        <span className={`badge-estado ${estadoBadgeClass[tutoria.tut_estado] || ''}`}>{estadoBonito(tutoria.tut_estado)}</span>
      </div>

      <div className="form-group">
        <label>Nuevo estado</label>
        <select className="form-control" value={nuevoEstado} onChange={(e) => setNuevoEstado(e.target.value)}>
          {estadosDisponibles.map((e) => (
            <option key={e} value={e}>{estadoBonito(e)}</option>
          ))}
        </select>
      </div>

      <div className="estado-row">
        <span className="estado-row-label">Nuevo estado:</span>
        <span className={`badge-estado ${estadoBadgeClass[nuevoEstado] || ''}`}>{estadoBonito(nuevoEstado)}</span>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="button" className="btn-form enviar" onClick={() => onConfirmar(nuevoEstado)}>Guardar Cambio</button>
      </div>
    </div>
  );
}
