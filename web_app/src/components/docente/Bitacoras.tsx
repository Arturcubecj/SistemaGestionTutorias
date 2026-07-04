import { useState, useEffect, useCallback } from 'react';
import Modal from '../Modal';
import {
  obtenerBitacoras, crearBitacora, obtenerTutorias, getPerfil,
} from '../../lib/api';

export default function Bitacoras() {
  const [bitacoras, setBitacoras] = useState<any[]>([]);
  const [atendidas, setAtendidas] = useState<any[]>([]);
  const [tutoriaId, setTutoriaId] = useState<string>('');
  const [observaciones, setObservaciones] = useState<string>('');
  const [recomendaciones, setRecomendaciones] = useState<string>('');
  const [requiereSeguimiento, setRequiereSeguimiento] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [busqueda, setBusqueda] = useState('');

  const perfil = typeof window !== 'undefined' ? getPerfil() : null;
  const docenteId = perfil?.doc_id || null;

  const cargar = useCallback(async () => {
    const bits = await obtenerBitacoras();
    setBitacoras(bits);
    // Tutorías atendidas del docente que aún no tienen bitácora
    const tuts = docenteId ? await obtenerTutorias({ docenteId, estado: 'ATENDIDA' }) : [];
    const conBitacora = new Set(bits.map((b: any) => b.bit_tutoria_id));
    setAtendidas(tuts.filter((t: any) => !conBitacora.has(t.tut_id)));
  }, [docenteId]);

  useEffect(() => { cargar(); }, [cargar]);

  const guardar = async () => {
    if (!tutoriaId || !observaciones.trim()) {
      alert('Selecciona una tutoría y escribe las observaciones.');
      return;
    }
    const res = await crearBitacora({
      bit_tutoria_id: Number(tutoriaId),
      bit_observaciones: observaciones,
      bit_recomendaciones: recomendaciones || null,
      bit_requiere_seguimiento: requiereSeguimiento,
    });
    if (res.result) {
      setIsModalOpen(false);
      setTutoriaId(''); setObservaciones(''); setRecomendaciones(''); setRequiereSeguimiento(false);
      cargar();
    } else {
      alert(res.message || 'No se pudo guardar la bitácora.');
    }
  };

  const filtradas = bitacoras.filter((b) =>
    (b.asignatura || '').toLowerCase().includes(busqueda.toLowerCase()) ||
    (b.bit_observaciones || '').toLowerCase().includes(busqueda.toLowerCase()));

  return (
    <section className="dashboard-card-panel">
      <div className="facultades-header">
        <div>
          <h3>Bitácoras de Atención</h3>
          <p className="facultades-subtitle">Registro de observaciones de tus tutorías atendidas.</p>
        </div>
        <button className="btn-nueva-facultad" onClick={() => setIsModalOpen(true)}>
          <i className="bi bi-plus-lg"></i> Nueva Bitácora
        </button>
      </div>

      <div className="facultades-search-container">
        <div className="facultades-search-box">
          <i className="bi bi-search"></i>
          <input className="facultades-search-input" placeholder="Buscar bitácora..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
      </div>

      <table className="custom-table">
        <thead>
          <tr>
            <th>Asignatura</th>
            <th>Observaciones</th>
            <th>Recomendaciones</th>
            <th>¿Requiere seguimiento?</th>
          </tr>
        </thead>
        <tbody>
          {filtradas.length > 0 ? (
            filtradas.map((b) => (
              <tr key={b.bit_id}>
                <td>{b.asignatura || `Tutoría #${b.bit_tutoria_id}`}</td>
                <td>{b.bit_observaciones}</td>
                <td>{b.bit_recomendaciones || '-'}</td>
                <td>{b.bit_requiere_seguimiento ? 'Sí' : 'No'}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan={4} className="empty-state">No hay bitácoras registradas.</td></tr>
          )}
        </tbody>
      </table>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} titulo="Nueva Bitácora">
        <div className="formulario-bitacora">
          <div className="form-group">
            <label>Tutoría atendida</label>
            <select className="form-control" value={tutoriaId} onChange={(e) => setTutoriaId(e.target.value)}>
              <option value="">Selecciona una tutoría</option>
              {atendidas.map((t) => (
                <option key={t.tut_id} value={t.tut_id}>{t.asignatura} - {t.estudiante} ({t.tut_fecha})</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Observaciones</label>
            <textarea className="form-control" rows={3} value={observaciones} onChange={(e) => setObservaciones(e.target.value)} placeholder="¿Qué se trabajó en la tutoría?" />
          </div>
          <div className="form-group">
            <label>Recomendaciones (opcional)</label>
            <textarea className="form-control" rows={2} value={recomendaciones} onChange={(e) => setRecomendaciones(e.target.value)} placeholder="Sugerencias para el estudiante" />
          </div>
          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" checked={requiereSeguimiento} onChange={(e) => setRequiereSeguimiento(e.target.checked)} id="req-seg" />
            <label htmlFor="req-seg" style={{ margin: 0 }}>Este caso requiere seguimiento académico</label>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-form cancelar" onClick={() => setIsModalOpen(false)}>Cancelar</button>
            <button type="button" className="btn-form enviar" onClick={guardar}>Guardar Bitácora</button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
