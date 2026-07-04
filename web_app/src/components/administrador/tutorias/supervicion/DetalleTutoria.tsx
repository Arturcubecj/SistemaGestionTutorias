import { estadoBonito } from '../../../../lib/api';

function Campo({ label, valor, icono }: any) {
  return (
    <div className="detalle-campo">
      <div className="detalle-campo-label"><i className={`bi ${icono}`}></i>{label}</div>
      <div className="detalle-campo-valor">{valor}</div>
    </div>
  );
}

export default function DetalleTutoria({ tutoria, onCerrar }: any) {
  if (!tutoria) return null;
  return (
    <div className="detalle-tutoria">
      <div className="detalle-estado-container">
        <span className="estado-badge">{estadoBonito(tutoria.tut_estado)}</span>
      </div>
      <div className="detalle-grid">
        <Campo label="Estudiante" valor={tutoria.estudiante} icono="bi-person" />
        <Campo label="Docente" valor={tutoria.docente || 'No asignado'} icono="bi-person-badge" />
        <Campo label="Asignatura" valor={tutoria.asignatura} icono="bi-book" />
        <Campo label="Tema" valor={tutoria.tut_tema} icono="bi-chat-left-text" />
        <Campo label="Modalidad" valor={tutoria.tut_modalidad} icono="bi-people" />
        <Campo label="Fecha" valor={tutoria.tut_fecha} icono="bi-calendar3" />
        <Campo label="Hora" valor={`${tutoria.tut_hora_inicio} - ${tutoria.tut_hora_fin}`} icono="bi-clock" />
      </div>
      <div className="detalle-observaciones">
        <div className="detalle-observaciones-label"><i className="bi bi-journal-text"></i>Descripción</div>
        <p className="detalle-observaciones-texto">{tutoria.tut_descripcion || 'Sin descripción registrada.'}</p>
      </div>
      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCerrar}>Cerrar</button>
      </div>
    </div>
  );
}
