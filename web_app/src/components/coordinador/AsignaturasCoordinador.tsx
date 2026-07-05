import { useState, useEffect, useCallback } from 'react';
import Modal from '../Modal';
import {
  obtenerAsignaturas, crearAsignatura, obtenerCarreras, obtenerDocentes,
  obtenerPeriodos, obtenerParalelos, crearParalelo, crearHorario,
} from '../../lib/api';

const DIAS = [
  { n: 1, t: 'Lunes' }, { n: 2, t: 'Martes' }, { n: 3, t: 'Miércoles' },
  { n: 4, t: 'Jueves' }, { n: 5, t: 'Viernes' }, { n: 6, t: 'Sábado' },
];

export default function AsignaturasCoordinador({ onVolver }) {
  const [asignaturas, setAsignaturas] = useState<any[]>([]);
  const [carreras, setCarreras] = useState<any[]>([]);
  const [docentes, setDocentes] = useState<any[]>([]);
  const [periodos, setPeriodos] = useState<any[]>([]);
  const [paralelos, setParalelos] = useState<any[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroCarrera, setFiltroCarrera] = useState('Todas');
  const [seleccionado, setSeleccionado] = useState<any>(null);
  const [modal, setModal] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);

  // Formularios de los modales
  const [formMateria, setFormMateria] = useState({ asi_name: '', asi_codigo: '', asi_carrera_id: '', asi_nivel: '' });
  const [formAsignar, setFormAsignar] = useState({ par_docente_id: '', par_periodo_id: '', par_name: 'A' });
  const [formHorario, setFormHorario] = useState({ hor_dia_semana: '', hor_hora_inicio: '', hor_hora_fin: '' });

  const cargar = useCallback(async () => {
    setCargando(true);
    const [a, c, d, p, par] = await Promise.all([
      obtenerAsignaturas(), obtenerCarreras(), obtenerDocentes(), obtenerPeriodos(), obtenerParalelos(),
    ]);
    setAsignaturas(a); setCarreras(c); setDocentes(d); setPeriodos(p); setParalelos(par);
    setCargando(false);
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const nombreCarrera = (id: number) => carreras.find((c) => c.car_id === id)?.car_name || '-';
  // Docente asignado a la materia = el del paralelo más reciente de esa asignatura
  const docenteDeMateria = (asiId: number) => {
    const p = paralelos.filter((x) => x.par_asignatura_id === asiId);
    if (p.length === 0) return null;
    const u = p[p.length - 1];
    return `${u.doc_nombres} ${u.doc_apellidos}`;
  };

  const carrerasDisponibles = ['Todas', ...Array.from(new Set(asignaturas.map((a) => a.car_name || nombreCarrera(a.asi_carrera_id))))];

  const asignaturasFiltradas = asignaturas.filter((a) => {
    const carrera = a.car_name || nombreCarrera(a.asi_carrera_id);
    const docente = docenteDeMateria(a.asi_id) || '';
    const coincideBusqueda =
      (a.asi_name || '').toLowerCase().includes(busqueda.toLowerCase()) ||
      (a.asi_codigo || '').toLowerCase().includes(busqueda.toLowerCase()) ||
      docente.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCarrera = filtroCarrera === 'Todas' || carrera === filtroCarrera;
    return coincideBusqueda && coincideCarrera;
  });

  const cerrar = () => { setModal(null); setSeleccionado(null); };

  // --- Acciones del flujo ---

  const guardarMateria = async () => {
    if (!formMateria.asi_name || !formMateria.asi_codigo || !formMateria.asi_carrera_id) {
      alert('Completa nombre, código y carrera.'); return;
    }
    const res = await crearAsignatura({
      asi_name: formMateria.asi_name,
      asi_codigo: formMateria.asi_codigo,
      asi_carrera_id: Number(formMateria.asi_carrera_id),
      asi_nivel: formMateria.asi_nivel ? Number(formMateria.asi_nivel) : 1,
    });
    if (res.result) {
      setFormMateria({ asi_name: '', asi_codigo: '', asi_carrera_id: '', asi_nivel: '' });
      cerrar(); cargar();
    } else alert(res.message || 'No se pudo crear la materia.');
  };

  const guardarAsignacion = async () => {
    if (!formAsignar.par_docente_id || !formAsignar.par_periodo_id) {
      alert('Selecciona docente y periodo.'); return;
    }
    const res = await crearParalelo({
      par_name: formAsignar.par_name || 'A',
      par_asignatura_id: seleccionado.asi_id,
      par_periodo_id: Number(formAsignar.par_periodo_id),
      par_docente_id: Number(formAsignar.par_docente_id),
    });
    if (res.result) {
      setFormAsignar({ par_docente_id: '', par_periodo_id: '', par_name: 'A' });
      cerrar(); cargar();
    } else alert(res.message || 'No se pudo asignar el docente.');
  };

  const guardarHorarioClase = async () => {
    const doc = paralelos.filter((x) => x.par_asignatura_id === seleccionado.asi_id).pop();
    if (!doc) { alert('Primero asigna un docente a esta materia.'); return; }
    if (!formHorario.hor_dia_semana || !formHorario.hor_hora_inicio || !formHorario.hor_hora_fin) {
      alert('Completa día y horas.'); return;
    }
    const res = await crearHorario({
      hor_docente_id: doc.par_docente_id,
      hor_asignatura_id: seleccionado.asi_id,
      hor_periodo_id: doc.par_periodo_id,
      hor_dia_semana: formHorario.hor_dia_semana,
      hor_hora_inicio: formHorario.hor_hora_inicio,
      hor_hora_fin: formHorario.hor_hora_fin,
      hor_modalidad: 'PRESENCIAL',
    });
    if (res.result) {
      setFormHorario({ hor_dia_semana: '', hor_hora_inicio: '', hor_hora_fin: '' });
      cerrar();
      alert('Horario de clase asignado al docente.');
    } else alert(res.message || 'No se pudo crear el horario.');
  };

  return (
    <div>

    {/* Encabezado */}
    <div className="asig-header">
        <div>
            <h2 className="asig-title">Asignaturas</h2>
            <p className="asig-subtitle">
                Crea materias, asigna docentes y define sus horarios de clase.
            </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => setModal('nueva')} className="asig-btn-volver" style={{ background: '#0f3d2e', color: '#fff' }}>
              <i className="bi bi-plus-lg"></i>
              Nueva Materia
          </button>
          <button onClick={onVolver} className="asig-btn-volver">
              <i className="bi bi-arrow-left"></i>
              Volver
          </button>
        </div>
    </div>

    {/* Toolbar */}
    <div className="asig-toolbar">
        <div className="asig-filtros">
            {carrerasDisponibles.map((c) => (
                <button key={c} onClick={() => setFiltroCarrera(c)}
                    className={`asig-filtro-btn ${filtroCarrera === c ? 'activo' : ''}`}>
                    {c}
                </button>
            ))}
        </div>
        <div className="asig-search">
            <i className="bi bi-search"></i>
            <input type="text" placeholder="Buscar asignatura..."
                value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
    </div>

    {/* Tabla */}
    <div className="asig-table-container">
        <table className="asig-table">
            <thead>
                <tr>
                    {['#', 'Nombre', 'Código', 'Carrera', 'Docente asignado', 'Nivel', 'Acciones'].map((h) => (
                        <th key={h}>{h}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {cargando ? (
                    <tr><td colSpan={7} className="asig-empty">Cargando...</td></tr>
                ) : asignaturasFiltradas.length > 0 ? (
                    asignaturasFiltradas.map((a, i) => (
                        <tr key={a.asi_id}>
                            <td>{i + 1}</td>
                            <td className="asig-bold">{a.asi_name}</td>
                            <td>{a.asi_codigo}</td>
                            <td className="asig-muted">{a.car_name || nombreCarrera(a.asi_carrera_id)}</td>
                            <td className="asig-muted">{docenteDeMateria(a.asi_id) || 'Sin asignar'}</td>
                            <td>{a.asi_nivel}</td>
                            <td>
                                <button className="btn-detalle" title="Asignar docente"
                                    onClick={() => { setSeleccionado(a); setModal('asignar'); }}>
                                    <i className="bi bi-person-plus"></i>
                                </button>
                                <button className="btn-detalle" title="Horario de clase"
                                    onClick={() => { setSeleccionado(a); setModal('horario'); }}>
                                    <i className="bi bi-clock"></i>
                                </button>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr><td colSpan={7} className="asig-empty">No se encontraron asignaturas.</td></tr>
                )}
            </tbody>
        </table>
    </div>

    {/* Modal: nueva materia */}
    <Modal isOpen={modal === 'nueva'} onClose={cerrar} titulo="Nueva Materia">
        <div className="asig-modal">
            <div className="form-group">
                <label>Nombre</label>
                <input className="form-control" value={formMateria.asi_name}
                    onChange={(e) => setFormMateria({ ...formMateria, asi_name: e.target.value })}
                    placeholder="Ej. Desarrollo de Aplicaciones Web Avanzada" />
            </div>
            <div className="form-group">
                <label>Código</label>
                <input className="form-control" value={formMateria.asi_codigo}
                    onChange={(e) => setFormMateria({ ...formMateria, asi_codigo: e.target.value })}
                    placeholder="Ej. DAWA" />
            </div>
            <div className="form-group">
                <label>Carrera</label>
                <select className="form-control" value={formMateria.asi_carrera_id}
                    onChange={(e) => setFormMateria({ ...formMateria, asi_carrera_id: e.target.value })}>
                    <option value="">Selecciona una carrera</option>
                    {carreras.map((c) => (
                        <option key={c.car_id} value={c.car_id}>{c.car_name}</option>
                    ))}
                </select>
            </div>
            <div className="form-group">
                <label>Nivel (semestre)</label>
                <input type="number" min="1" max="10" className="form-control" value={formMateria.asi_nivel}
                    onChange={(e) => setFormMateria({ ...formMateria, asi_nivel: e.target.value })}
                    placeholder="Ej. 7" />
            </div>
            <div className="form-actions">
                <button type="button" className="btn-form cancelar" onClick={cerrar}>Cancelar</button>
                <button type="button" className="btn-form enviar" onClick={guardarMateria}>Guardar</button>
            </div>
        </div>
    </Modal>

    {/* Modal: asignar docente (combobox) */}
    <Modal isOpen={modal === 'asignar'} onClose={cerrar} titulo="Asignar Docente a la Materia">
        {seleccionado && (
            <div className="asig-modal">
                <p className="asig-subtitle" style={{ marginBottom: 12 }}>
                    Materia: <strong>{seleccionado.asi_name}</strong>
                </p>
                <div className="form-group">
                    <label>Docente</label>
                    <select className="form-control" value={formAsignar.par_docente_id}
                        onChange={(e) => setFormAsignar({ ...formAsignar, par_docente_id: e.target.value })}>
                        <option value="">Selecciona un docente</option>
                        {docentes.map((d) => (
                            <option key={d.doc_id} value={d.doc_id}>{d.doc_nombres} {d.doc_apellidos}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Periodo</label>
                    <select className="form-control" value={formAsignar.par_periodo_id}
                        onChange={(e) => setFormAsignar({ ...formAsignar, par_periodo_id: e.target.value })}>
                        <option value="">Selecciona un periodo</option>
                        {periodos.map((p) => (
                            <option key={p.prd_id} value={p.prd_id}>{p.prd_name}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Paralelo</label>
                    <input className="form-control" value={formAsignar.par_name}
                        onChange={(e) => setFormAsignar({ ...formAsignar, par_name: e.target.value })}
                        placeholder="Ej. A" />
                </div>
                <div className="form-actions">
                    <button type="button" className="btn-form cancelar" onClick={cerrar}>Cancelar</button>
                    <button type="button" className="btn-form enviar" onClick={guardarAsignacion}>Asignar</button>
                </div>
            </div>
        )}
    </Modal>

    {/* Modal: horario de clase del docente */}
    <Modal isOpen={modal === 'horario'} onClose={cerrar} titulo="Horario de Clase">
        {seleccionado && (
            <div className="asig-modal">
                <p className="asig-subtitle" style={{ marginBottom: 12 }}>
                    Materia: <strong>{seleccionado.asi_name}</strong> — Docente: <strong>{docenteDeMateria(seleccionado.asi_id) || 'Sin asignar'}</strong>
                </p>
                <div className="form-group">
                    <label>Día de la semana</label>
                    <select className="form-control" value={formHorario.hor_dia_semana}
                        onChange={(e) => setFormHorario({ ...formHorario, hor_dia_semana: e.target.value })}>
                        <option value="">Selecciona un día</option>
                        {DIAS.map((d) => (
                            <option key={d.n} value={d.n}>{d.t}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Hora inicio</label>
                    <input type="time" className="form-control" value={formHorario.hor_hora_inicio}
                        onChange={(e) => setFormHorario({ ...formHorario, hor_hora_inicio: e.target.value })} />
                </div>
                <div className="form-group">
                    <label>Hora fin</label>
                    <input type="time" className="form-control" value={formHorario.hor_hora_fin}
                        onChange={(e) => setFormHorario({ ...formHorario, hor_hora_fin: e.target.value })} />
                </div>
                <div className="form-actions">
                    <button type="button" className="btn-form cancelar" onClick={cerrar}>Cancelar</button>
                    <button type="button" className="btn-form enviar" onClick={guardarHorarioClase}>Guardar Horario</button>
                </div>
            </div>
        )}
    </Modal>

    </div>
  );
}
