import { useState, useEffect, useCallback } from 'react';
import Modal from '../Modal';
import {
  getPerfil, obtenerMateriasDocente, obtenerHorarios, crearHorario, eliminarHorario,
} from '../../lib/api';

export default function GestionHorarios() {

  // Materias reales: las que el coordinador asignó al docente (paralelos)
  const [materiasDocente, setMateriasDocente] = useState<any[]>([]);
  const [horarios, setHorarios] = useState<any[]>([]);
  const [materia, setMateria] = useState('');
  const [fecha, setFecha] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFin, setHoraFin] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const perfil = typeof window !== 'undefined' ? getPerfil() : null;
  const docenteId = perfil?.doc_id || null;

  const cargar = useCallback(async () => {
    if (!docenteId) return;
    const [mats, hors] = await Promise.all([
      obtenerMateriasDocente(docenteId),
      obtenerHorarios({ docenteId }),
    ]);
    setMateriasDocente(mats);
    // Solo los horarios de tutoría (con fecha y materia)
    setHorarios(hors.filter((h: any) => h.hor_fecha && h.hor_asignatura_id));
  }, [docenteId]);

  useEffect(() => { cargar(); }, [cargar]);

  const agregarHorario = async () => {
    if (!materia || !fecha || !horaInicio || !horaFin) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    const inicio = parseInt(horaInicio.replace(':', ''));
    const fin = parseInt(horaFin.replace(':', ''));

    if (fin <= inicio) {
      alert("La hora de fin debe ser posterior a la hora de inicio.");
      return;
    }

    const res = await crearHorario({
      hor_docente_id: docenteId,
      hor_asignatura_id: Number(materia),
      hor_fecha: fecha,
      hor_hora_inicio: horaInicio,
      hor_hora_fin: horaFin,
      hor_modalidad: 'PRESENCIAL',
    });

    if (res.result) {
      setMateria(''); setFecha(''); setHoraInicio(''); setHoraFin('');
      setIsModalOpen(false);
      cargar();
    } else {
      alert(res.message || 'No se pudo guardar el horario.');
    }
  };

  const quitarHorario = async (h: any) => {
    if (h.hor_ocupado) {
      alert("Este horario ya fue reservado por un estudiante, no se puede eliminar.");
      return;
    }
    const res = await eliminarHorario(h.hor_id);
    if (res.result) cargar();
    else alert(res.message || 'No se pudo eliminar el horario.');
  };

  return (
    <section className="dashboard-card-panel">
      <div className="header-con-boton">
        <h3>Mis Horarios por Materia</h3>
        <button className="btn-agregar-horario" onClick={() => setIsModalOpen(true)}>+ Agregar Disponibilidad</button>
      </div>

      <div className="horarios-lista">
        {horarios.length > 0 ? (
          <ul>
            {horarios.map((h) => (
              <li key={h.hor_id} className="horario-item">
                <span className="horario-texto">
                  <strong>{h.asi_name}</strong> - {h.hor_fecha} | {h.hor_hora_inicio} a {h.hor_hora_fin}
                  {h.hor_ocupado ? ' — RESERVADO' : ''}
                </span>
                <button className="btn-eliminar-horario" onClick={() => quitarHorario(h)}>
                  <i className="bi bi-trash"></i>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">No tienes horarios registrados.</div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} titulo="Nueva Disponibilidad">
        <div className="formulario-modal">
          <div className="campo-grupo">
            <label>Seleccionar Materia:</label>
            <select className="horarios-input" value={materia} onChange={(e) => setMateria(e.target.value)}>
              <option value="">Selecciona una materia</option>
              {materiasDocente.length > 0 ? (
                materiasDocente.map((mat) => (
                  <option key={mat.asi_id} value={mat.asi_id}>{mat.asi_name}</option>
                ))
              ) : (
                <option disabled>El coordinador aún no te asigna materias</option>
              )}
            </select>
          </div>

          <div className="campo-grupo">
            <label>Fecha:</label>
            <input type="date" className="horarios-input" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>

          <div className="campo-grupo-doble">
            <div className="campo-grupo">
               <label>Hora Inicio:</label>
               <input type="time" className="horarios-input" value={horaInicio} onChange={(e) => setHoraInicio(e.target.value)} />
            </div>
            <div className="campo-grupo">
               <label>Hora Fin:</label>
               <input type="time" className="horarios-input" value={horaFin} onChange={(e) => setHoraFin(e.target.value)} />
            </div>
          </div>
          <button className="btn-agregar-horario btn-bloque" onClick={agregarHorario}>Guardar</button>
        </div>
      </Modal>
    </section>
  );
}
