import { estadoBonito } from '../../../lib/api';

const estadoBadgeClass: Record<string, string> = {
  SOLICITADA: 'detalle-estado-badge--solicitada',
  PENDIENTE: 'detalle-estado-badge--pendiente',
  CONFIRMADA: 'detalle-estado-badge--confirmada',
  ATENDIDA: 'detalle-estado-badge--atendida',
  CANCELADA: 'detalle-estado-badge--cancelada',
  NO_ASISTIDA: 'detalle-estado-badge--no-asistida',
};

export default function DetalleTutoriaCoord({ tutoria, onCerrar }: any) {
  if (!tutoria) return null;

  const campos = [
    { label: 'Estudiante', valor: tutoria.estudiante, icono: 'bi-person' },
    { label: 'Docente', valor: tutoria.docente || 'No asignado', icono: 'bi-person-badge' },
    { label: 'Asignatura', valor: tutoria.asignatura, icono: 'bi-book' },
    { label: 'Tema', valor: tutoria.tut_tema, icono: 'bi-chat-left-text' },
    { label: 'Modalidad', valor: tutoria.tut_modalidad, icono: 'bi-people' },
    { label: 'Fecha', valor: tutoria.tut_fecha, icono: 'bi-calendar3' },
    { label: 'Hora', valor: `${tutoria.tut_hora_inicio} - ${tutoria.tut_hora_fin}`, icono: 'bi-clock' },
  ];

  return (
    <div className="detalle-tutoria-wrapper">
      <div className="detalle-estado-row">
        <span className={`detalle-estado-badge ${estadoBadgeClass[tutoria.tut_estado] || ''}`}>
          {estadoBonito(tutoria.tut_estado)}
        </span>
      </div>

      <div className="detalle-grid">
        {campos.map((c, i) => (
          <div key={i} className="detalle-campo">
            <div className="detalle-campo-label"><i className={`bi ${c.icono}`}></i>{c.label}</div>
            <div className="detalle-campo-valor">{c.valor}</div>
          </div>
        ))}
      </div>

      <div className="detalle-observaciones">
        <div className="detalle-observaciones-label">
          <i className="bi bi-journal-text"></i>Descripción de la solicitud
        </div>
        <p className={`detalle-observaciones-texto ${tutoria.tut_descripcion ? 'detalle-observaciones-texto--con-texto' : 'detalle-observaciones-texto--vacio'}`}>
          {tutoria.tut_descripcion || 'Sin descripción registrada.'}
        </p>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCerrar}>Cerrar</button>
      </div>
    </div>
  );
}
