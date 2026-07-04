export default function FormularioAsignatura({ formData, onChange, onSubmit, onCancelar, textoBoton, carreras = [] }) {
  return (
    <form onSubmit={onSubmit} className="formulario-asignatura">
      <div className="form-group">
        <label>Nombre de la Asignatura</label>
        <input name="asi_name" className="form-control"
          placeholder="Ej. Desarrollo de Aplicaciones Web Avanzada"
          value={formData.asi_name} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Código</label>
        <input name="asi_codigo" className="form-control"
          placeholder="Ej. DAWA"
          value={formData.asi_codigo} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Carrera</label>
        <select name="asi_carrera_id" className="form-control"
          value={formData.asi_carrera_id} onChange={onChange} required>
          <option value="">Selecciona una carrera</option>
          {carreras.map((c) => (
            <option key={c.car_id} value={c.car_id}>{c.car_name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Nivel (semestre)</label>
        <input name="asi_nivel" type="number" min="1" max="10" className="form-control"
          placeholder="Ej. 7"
          value={formData.asi_nivel} onChange={onChange} required />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-form enviar">{textoBoton}</button>
      </div>
    </form>
  );
}
