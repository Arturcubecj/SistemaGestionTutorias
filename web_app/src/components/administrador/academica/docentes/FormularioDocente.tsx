export default function FormularioDocente({ formData, onChange, onSubmit, onCancelar, textoBoton }) {
  return (
    <form onSubmit={onSubmit} className="formulario-docente">
      <div className="form-group">
        <label>Cédula</label>
        <input name="doc_cedula" className="form-control" placeholder="Ej. 0912345678"
          value={formData.doc_cedula} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Nombres</label>
        <input name="doc_nombres" className="form-control" placeholder="Ej. Juan Carlos"
          value={formData.doc_nombres} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Apellidos</label>
        <input name="doc_apellidos" className="form-control" placeholder="Ej. Cedeño Pérez"
          value={formData.doc_apellidos} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Correo</label>
        <input name="doc_correo" type="email" className="form-control" placeholder="Ej. jcedeno@ug.edu.ec"
          value={formData.doc_correo} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Teléfono</label>
        <input name="doc_telefono" className="form-control" placeholder="Ej. 0987654321"
          value={formData.doc_telefono} onChange={onChange} />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-form enviar">{textoBoton}</button>
      </div>
    </form>
  );
}
