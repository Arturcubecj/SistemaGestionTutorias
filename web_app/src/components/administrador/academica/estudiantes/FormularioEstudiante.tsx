export default function FormularioEstudiante({ formData, onChange, onSubmit, onCancelar, textoBoton, carreras = [] }) {
  return (
    <form onSubmit={onSubmit} className="formulario-estudiante">
      <div className="form-group">
        <label>Cédula</label>
        <input name="est_cedula" className="form-control" placeholder="Ej. 0923456789"
          value={formData.est_cedula} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Nombres</label>
        <input name="est_nombres" className="form-control" placeholder="Ej. Anderson"
          value={formData.est_nombres} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Apellidos</label>
        <input name="est_apellidos" className="form-control" placeholder="Ej. Espinoza"
          value={formData.est_apellidos} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Correo</label>
        <input name="est_correo" type="email" className="form-control" placeholder="Ej. aespinoza@ug.edu.ec"
          value={formData.est_correo} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Teléfono</label>
        <input name="est_telefono" className="form-control" placeholder="Ej. 0991234567"
          value={formData.est_telefono} onChange={onChange} />
      </div>

      <div className="form-group">
        <label>Carrera</label>
        <select name="est_carrera_id" className="form-control"
          value={formData.est_carrera_id} onChange={onChange} required>
          <option value="">Selecciona una carrera</option>
          {carreras.map((c) => (
            <option key={c.car_id} value={c.car_id}>{c.car_name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Nivel (semestre)</label>
        <input name="est_nivel" type="number" min="1" max="10" className="form-control" placeholder="Ej. 7"
          value={formData.est_nivel} onChange={onChange} />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-form enviar">{textoBoton}</button>
      </div>
    </form>
  );
}
