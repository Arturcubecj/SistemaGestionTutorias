export default function FormularioPeriodo({ formData, onChange, onSubmit, onCancelar, textoBoton }) {
  return (
    <form onSubmit={onSubmit} className="formulario-periodo">
      <div className="form-group">
        <label>Nombre del Periodo</label>
        <input name="prd_name" className="form-control"
          placeholder="Ej. 2026 - 2027 CI"
          value={formData.prd_name} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Fecha de Inicio</label>
        <input name="prd_fecha_inicio" type="date" className="form-control"
          value={formData.prd_fecha_inicio} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Fecha de Fin</label>
        <input name="prd_fecha_fin" type="date" className="form-control"
          value={formData.prd_fecha_fin} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Estado del Periodo</label>
        <select name="prd_activo" className="form-control"
          value={formData.prd_activo} onChange={onChange}>
          <option value="true">Activo</option>
          <option value="false">Inactivo</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-form enviar">{textoBoton}</button>
      </div>
    </form>
  );
}
