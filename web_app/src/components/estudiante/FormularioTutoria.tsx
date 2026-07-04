import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { obtenerAsignaturas } from '../../lib/api';

interface FormProps {
  onCancelar: () => void;
  onExito: (bodyBackend: any) => void;
  estudianteId: number | null;
}

export default function FormularioSolicitud({ onCancelar, onExito, estudianteId }: FormProps) {
  const [asignaturas, setAsignaturas] = useState<any[]>([]);
  const [form, setForm] = useState({
    tut_asignatura_id: '',
    tut_tema: '',
    tut_descripcion: '',
    tut_fecha: '',
    tut_hora_inicio: '',
    tut_hora_fin: '',
    tut_modalidad: 'PRESENCIAL',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setAsignaturas(await obtenerAsignaturas());
      } catch {
        setError('No se pudieron cargar las asignaturas.');
      }
    })();
  }, []);

  const manejarCambio = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const manejarSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!estudianteId) {
      setError('No se encontró tu perfil de estudiante. Vuelve a iniciar sesión.');
      return;
    }
    // Arma el body EXACTO que espera el backend (SolicitudTutoriaRequest)
    const body = {
      tut_estudiante_id: estudianteId,
      tut_asignatura_id: Number(form.tut_asignatura_id),
      tut_tema: form.tut_tema,
      tut_descripcion: form.tut_descripcion || null,
      tut_fecha: form.tut_fecha,
      tut_hora_inicio: form.tut_hora_inicio,
      tut_hora_fin: form.tut_hora_fin,
      tut_modalidad: form.tut_modalidad,
    };
    onExito(body);
  };

  return (
    <form onSubmit={manejarSubmit} className="formulario-tutoria">
      {error && <div className="form-error" style={{ color: '#dc2626', marginBottom: 10 }}>{error}</div>}

      <div className="form-group">
        <label>Asignatura</label>
        <select name="tut_asignatura_id" className="form-control" value={form.tut_asignatura_id} onChange={manejarCambio} required>
          <option value="">Selecciona una asignatura</option>
          {asignaturas.map((a) => (
            <option key={a.asi_id} value={a.asi_id}>{a.asi_codigo} - {a.asi_name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Tema</label>
        <input name="tut_tema" className="form-control" placeholder="Ej. Dudas sobre derivadas" value={form.tut_tema} onChange={manejarCambio} required />
      </div>

      <div className="form-group">
        <label>Descripción (opcional)</label>
        <textarea name="tut_descripcion" className="form-control" rows={2} placeholder="Detalla tu consulta" value={form.tut_descripcion} onChange={manejarCambio} />
      </div>

      <div className="form-group">
        <label>Fecha</label>
        <input name="tut_fecha" type="date" className="form-control" value={form.tut_fecha} onChange={manejarCambio} required />
      </div>

      <div className="form-row" style={{ display: 'flex', gap: 12 }}>
        <div className="form-group" style={{ flex: 1 }}>
          <label>Hora inicio</label>
          <input name="tut_hora_inicio" type="time" className="form-control" value={form.tut_hora_inicio} onChange={manejarCambio} required />
        </div>
        <div className="form-group" style={{ flex: 1 }}>
          <label>Hora fin</label>
          <input name="tut_hora_fin" type="time" className="form-control" value={form.tut_hora_fin} onChange={manejarCambio} required />
        </div>
      </div>

      <div className="form-group">
        <label>Modalidad</label>
        <select name="tut_modalidad" className="form-control" value={form.tut_modalidad} onChange={manejarCambio}>
          <option value="PRESENCIAL">Presencial</option>
          <option value="VIRTUAL">Virtual</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-form enviar">Enviar Solicitud</button>
      </div>
    </form>
  );
}
