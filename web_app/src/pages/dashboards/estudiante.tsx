import { useState, useEffect, useCallback } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import Modal from '../../components/Modal';
import FormularioSolicitud from '../../components/estudiante/FormularioTutoria';
import Historial from '../../components/estudiante/Historial';
import Reportes from '../../components/estudiante/Reportes';
import Calendario from '../../components/estudiante/Calendario';
import AsistenteIA from '../../components/estudiante/AsistenteIA';
import {
  obtenerTutorias, crearSolicitudTutoria, cambiarEstadoTutoria,
  getPerfil, estadoBonito,
} from '../../lib/api';

// La tutoría tal como la devuelve el backend (con nombres ya resueltos por los JOIN).
export interface Tutoria {
  tut_id: number;
  tut_estudiante_id: number;
  estudiante: string;
  tut_docente_id: number | null;
  docente: string | null;
  tut_asignatura_id: number;
  asignatura: string;
  tut_tema: string;
  tut_descripcion: string;
  tut_fecha: string;
  tut_hora_inicio: string;
  tut_hora_fin: string;
  tut_modalidad: string;
  tut_estado: string;
  tut_asistencia: boolean | null;
}

export default function EstudianteDashboard() {
  const [rol, setRol] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [vistaActual, setVistaActual] = useState<string>('inicio');
  const [listaSolicitudes, setListaSolicitudes] = useState<Tutoria[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  //const perfil = typeof window !== 'undefined' ? getPerfil() : null;
  //const estudianteId = perfil?.est_id || null;
  const [perfil, setPerfil] = useState<any>(null);
  const estudianteId = perfil?.est_id || null;

  const cargarTutorias = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const datos = estudianteId
        ? await obtenerTutorias({ estudianteId })
        : await obtenerTutorias();
      setListaSolicitudes(datos);
    } catch {
      setError('No se pudieron cargar tus tutorías.');
    } finally {
      setCargando(false);
    }
  }, [estudianteId]);

  useEffect(() => {
    const savedRole = localStorage.getItem('role');

    if (savedRole) {
      setRol(savedRole);
    }

    const datosPerfil = getPerfil();

    if (datosPerfil) {
      setPerfil(datosPerfil);
    }

    cargarTutorias();

  }, [cargarTutorias]);

  const menuEstudianteEstructurado = [
    {
      categoria: 'GENERAL',
      items: [
        { nombre: 'Inicio', ruta: '#', icono: 'bi-house-door', accion: () => setVistaActual('inicio') },
        { nombre: 'Asistente IA', ruta: '#', icono: 'bi-cpu', accion: () => setVistaActual('ia') },
      ],
    },
    {
      categoria: 'TUTORÍAS',
      items: [
        { nombre: 'Nueva Solicitud', ruta: '#', icono: 'bi-plus-circle', accion: () => setIsModalOpen(true) },
        { nombre: 'Calendario', ruta: '#', icono: 'bi-calendar-event', accion: () => setVistaActual('calendario') },
        { nombre: 'Historial', ruta: '#', icono: 'bi-clock-history', accion: () => setVistaActual('historial') },
        { nombre: 'Mis Reportes', ruta: '#', icono: 'bi-file-earmark-bar-graph', accion: () => setVistaActual('reportes') },
      ],
    },
  ];

  // Recibe el body ya armado por el formulario (con ids reales) y lo envía al backend.
  const manejarExitoSolicitud = async (bodyBackend: any) => {
    const res = await crearSolicitudTutoria(bodyBackend);
    if (res.result) {
      setIsModalOpen(false);
      await cargarTutorias();
      alert('¡Solicitud enviada con éxito! Revisa la pestaña Historial.');
    } else {
      alert(res.message || 'No se pudo enviar la solicitud.');
    }
  };

  const cancelarSolicitud = async (idTutoria: number) => {
    const res = await cambiarEstadoTutoria(idTutoria, 'CANCELADA');
    if (res.result) {
      await cargarTutorias();
      alert('La solicitud ha sido cancelada.');
    } else {
      alert(res.message || 'No se pudo cancelar la solicitud.');
    }
  };

  const programadas = listaSolicitudes.filter((t) => t.tut_estado === 'CONFIRMADA');

  return (
    <div className="dashboard-layout">
      <Sidebar titulo="Menu" menuEstructurado={menuEstudianteEstructurado} />

      <div className="dashboard-viewport">
        <Header />
        <main className="main-content-body">
          {vistaActual === 'inicio' && (
            <>
              <h2>Hola, bienvenido {perfil?.est_nombres?.split(' ')[0] || rol}</h2>
              <p className="dashboard-subtitle">Panel de control para la gestión de tus tutorías académicas.</p>
              <div className="dashboard-grid">
                <section className="dashboard-card-panel">
                  <h3>Mis tutorías Programadas</h3>
                  {cargando ? (
                    <div className="empty-state">Cargando...</div>
                  ) : programadas.length === 0 ? (
                    <div className="empty-state">No tienes tutorías programadas para esta semana.</div>
                  ) : (
                    <div className="lista-tutorias-programadas">
                      {programadas.map((tutoria) => (
                        <div key={tutoria.tut_id} className="tutoria-item">
                          <strong>{tutoria.asignatura}</strong>
                          <p className="tutoria-info">
                            <i className="bi bi-calendar-event"></i> {tutoria.tut_fecha} | <i className="bi bi-clock"></i> {tutoria.tut_hora_inicio}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <aside className="dashboard-card-panel">
                  <h3>Acciones rápidas</h3>
                  <div className="quick-actions-list">
                    <button className="btn-quick-action primary" onClick={() => setIsModalOpen(true)}>Solicitar nueva tutoría</button>
                    <button className="btn-quick-action" onClick={() => setVistaActual('historial')}>Consultar mi Historial</button>
                  </div>
                </aside>
              </div>
              {error && <p style={{ color: '#dc2626', marginTop: 12 }}>{error}</p>}
            </>
          )}

          {vistaActual === 'historial' && (
            <Historial solicitudes={listaSolicitudes} onCancelarSolicitud={cancelarSolicitud} />
          )}
          {vistaActual === 'reportes' && <Reportes solicitudes={listaSolicitudes} />}
          {vistaActual === 'calendario' && <Calendario solicitudes={listaSolicitudes} />}
          {vistaActual === 'ia' && <AsistenteIA />}
        </main>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} titulo="Nueva Solicitud de Tutoría">
        <FormularioSolicitud onCancelar={() => setIsModalOpen(false)} onExito={manejarExitoSolicitud} estudianteId={estudianteId} />
      </Modal>
    </div>
  );
}
