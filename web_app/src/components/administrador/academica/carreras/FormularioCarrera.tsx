export default function FormularioCarrera({ formData, onChange, onSubmit, onCancelar, textoBoton, facultades = [] }) {
  return (
    <form onSubmit={onSubmit} className="formulario-carrera">
      <div className="form-group">
        <label>Nombre de la Carrera</label>
        <input name="car_name" className="form-control"
          placeholder="Ej. Ingeniería en Software"
          value={formData.car_name} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Facultad</label>
        <select name="car_facultad_id" className="form-control"
          value={formData.car_facultad_id} onChange={onChange} required>
          <option value="">Selecciona una facultad</option>
          {facultades.map((f) => (
            <option key={f.fac_id} value={f.fac_id}>{f.fac_name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Descripción</label>
        <textarea name="car_description" className="form-control" rows={3}
          placeholder="Breve descripción de la carrera"
          value={formData.car_description} onChange={onChange} required />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-form enviar">{textoBoton}</button>
      </div>
    </form>
  );
}
