export default function EliminarItem({ estudiante, onConfirmar, onCancelar }) {
  return (
    <div className="eliminar-facultad-container">
      <i className="bi bi-exclamation-triangle-fill eliminar-facultad-icon"></i>
      <p className="eliminar-facultad-text">
        ¿Estás seguro de que deseas eliminar el estudiante
      </p>
      <strong className="eliminar-facultad-nombre">
        {estudiante?.est_nombres}?
      </strong>
      <p className="eliminar-facultad-text">
        El registro se desactivará del sistema (eliminación lógica).
      </p>
      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="button" className="btn-form eliminar" onClick={onConfirmar}>Sí, eliminar</button>
      </div>
    </div>
  );
}
