export default function EliminarTutoria({ tutoria, onConfirmar, onCancelar }: any) {
  return (
    <div className="eliminar-tutoria">
      <i className="bi bi-exclamation-triangle-fill eliminar-icono"></i>
      <p className="eliminar-texto">¿Estás seguro de que deseas cancelar la tutoría de</p>
      <strong className="eliminar-dato">{tutoria?.estudiante} - {tutoria?.asignatura}?</strong>
      <p className="eliminar-texto">La tutoría pasará a estado Cancelada.</p>
      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="button" className="btn-eliminar-confirmar" onClick={onConfirmar}>Sí, cancelar</button>
      </div>
    </div>
  );
}
