import { useState, useEffect, useCallback } from 'react';
import {
  obtenerSeguimientos, crearSeguimiento, obtenerEstudiantes,
} from '../../../lib/api';

export default function SeguimientoCaso({ onCerrar }: any) {
  const [seguimientos, setSeguimientos] = useState<any[]>([]);
  const [estudiantes, setEstudiantes] = useState<any[]>([]);
  const [modoNuevo, setModoNuevo] = useState(false);
  const [form, setForm] = useState({ seg_estudiante_id: '', seg_motivo: '', seg_acciones: '' });
  const [cargando, setCargando] = useState(true);

  const cargar = useCallback(async () => {
    setCargando(true);
    const [segs, ests] = await Promise.all([obtenerSeguimientos(), obtenerEstudiantes()]);
    setSeguimientos(segs);
    setEstudiantes(ests);
    setCargando(false);
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const guardarNuevo = async () => {
    if (!form.seg_estudiante_id || !form.seg_motivo.trim()) {
      alert('Selecciona un estudiante y escribe el motivo.');
      return;
    }
    const res = await crearSeguimiento({
      seg_estudiante_id: Number(form.seg_estudiante_id),
      seg_motivo: form.seg_motivo,
      seg_acciones: form.seg_acciones || null,
      seg_estado: 'ABIERTO',
    });
    if (res.result) {
      setModoNuevo(false);
      setForm({ seg_estudiante_id: '', seg_motivo: '', seg_acciones: '' });
      cargar();
    } else {
      alert(res.message || 'No se pudo crear el seguimiento.');
    }
  };

  if (modoNuevo) {
    return (
      <div className="seg-wrapper">
        <button className="btn-volver-inline" onClick={() => setModoNuevo(false)}>
          <i className="bi bi-arrow-left"></i> Volver
        </button>
        <div className="form-group">
          <label>Estudiante</label>
          <select className="form-control" value={form.seg_estudiante_id} onChange={(e) => setForm({ ...form, seg_estudiante_id: e.target.value })}>
            <option value="">Selecciona un estudiante</option>
            {estudiantes.map((es) => (
              <option key={es.est_id} value={es.est_id}>{es.est_nombres} {es.est_apellidos}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Motivo del caso</label>
          <textarea className="form-control" rows={2} value={form.seg_motivo} onChange={(e) => setForm({ ...form, seg_motivo: e.target.value })} placeholder="Ej. Dificultades reiteradas en la asignatura" />
        </div>
        <div className="form-group">
          <label>Acciones (opcional)</label>
          <textarea className="form-control" rows={2} value={form.seg_acciones} onChange={(e) => setForm({ ...form, seg_acciones: e.target.value })} placeholder="Acciones tomadas o recomendadas" />
        </div>
        <div className="form-actions">
          <button type="button" className="btn-form cancelar" onClick={() => setModoNuevo(false)}>Cancelar</button>
          <button type="button" className="btn-form enviar" onClick={guardarNuevo}>Guardar Caso</button>
        </div>
      </div>
    );
  }

  return (
    <div className="seg-wrapper">
      <div className="facultades-header">
        <p className="facultades-subtitle">Casos de seguimiento académico registrados.</p>
        <button className="btn-nueva-facultad" onClick={() => setModoNuevo(true)}>
          <i className="bi bi-plus-lg"></i> Nuevo Caso
        </button>
      </div>

      <table className="custom-table">
        <thead>
          <tr>
            <th>Estudiante</th>
            <th>Motivo</th>
            <th>Acciones</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {cargando ? (
            <tr><td colSpan={4} className="empty-state">Cargando...</td></tr>
          ) : seguimientos.length > 0 ? (
            seguimientos.map((s) => (
              <tr key={s.seg_id}>
                <td>{s.estudiante || `Estudiante #${s.seg_estudiante_id}`}</td>
                <td>{s.seg_motivo}</td>
                <td>{s.seg_acciones || '-'}</td>
                <td>{s.seg_estado}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan={4} className="empty-state">No hay casos de seguimiento.</td></tr>
          )}
        </tbody>
      </table>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCerrar}>Cerrar</button>
      </div>
    </div>
  );
}
