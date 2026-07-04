export default function FormularioFacultad({ formData, onChange, onSubmit, onCancelar, textoBoton }) {
  return (
    <form onSubmit={onSubmit} className="formulario-facultad">
      <div className="form-group">
        <label>Nombre de la Facultad</label>
        <input name="fac_name" className="form-control"
          placeholder="Ej. Facultad de Ciencias Matemáticas y Físicas"
          value={formData.fac_name} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Descripción</label>
        <textarea name="fac_description" className="form-control" rows={3}
          placeholder="Breve descripción de la facultad"
          value={formData.fac_description} onChange={onChange} required />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-form enviar">{textoBoton}</button>
      </div>
    </form>
  );
}
