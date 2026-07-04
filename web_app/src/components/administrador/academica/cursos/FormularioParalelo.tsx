export default function FormularioParalelo({ formData, onChange, onSubmit, onCancelar, textoBoton, asignaturas = [], periodos = [], docentes = [] }) {
  return (
    <form onSubmit={onSubmit} className="formulario-paralelo">
      <div className="form-group">
        <label>Nombre del Paralelo</label>
        <input name="par_name" className="form-control" placeholder="Ej. Paralelo A"
          value={formData.par_name} onChange={onChange} required />
      </div>

      <div className="form-group">
        <label>Asignatura</label>
        <select name="par_asignatura_id" className="form-control"
          value={formData.par_asignatura_id} onChange={onChange} required>
          <option value="">Selecciona una asignatura</option>
          {asignaturas.map((a) => (
            <option key={a.asi_id} value={a.asi_id}>{a.asi_codigo} - {a.asi_name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Periodo</label>
        <select name="par_periodo_id" className="form-control"
          value={formData.par_periodo_id} onChange={onChange} required>
          <option value="">Selecciona un periodo</option>
          {periodos.map((p) => (
            <option key={p.prd_id} value={p.prd_id}>{p.prd_name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Docente</label>
        <select name="par_docente_id" className="form-control"
          value={formData.par_docente_id} onChange={onChange} required>
          <option value="">Selecciona un docente</option>
          {docentes.map((d) => (
            <option key={d.doc_id} value={d.doc_id}>{d.doc_nombres} {d.doc_apellidos}</option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-form enviar">{textoBoton}</button>
      </div>
    </form>
  );
}
