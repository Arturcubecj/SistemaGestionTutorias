import { useState, useEffect, useCallback } from 'react';
import { Tutoria } from '../../pages/dashboards/estudiante';
import {
  obtenerTutorias, cambiarEstadoTutoria, asignarDocente,
  registrarAsistencia, estadoBonito,
} from '../../lib/api';

interface Props {
  docenteId: number | null;
  onCambio?: () => void;
}

export default function GestionSolicitudes({ docenteId, onCambio }: Props) {
  const [solicitudes, setSolicitudes] = useState<Tutoria[]>([]);
  const [cargando, setCargando] = useState(true);

  const cargar = useCallback(async () => {
    setCargando(true);
    // El docente ve las asignadas a él, y también las que aún no tienen docente (para tomarlas)
    const [mias, sinAsignar] = await Promise.all([
      docenteId ? obtenerTutorias({ docenteId }) : Promise.resolve([]),
      obtenerTutorias({ estado: 'SOLICITADA' }),
    ]);
    // Unir sin duplicar por tut_id
    const mapa = new Map<number, Tutoria>();
    [...mias, ...sinAsignar].forEach((t) => mapa.set(t.tut_id, t));
    setSolicitudes(Array.from(mapa.values()));
    setCargando(false);
  }, [docenteId]);

  useEffect(() => { cargar(); }, [cargar]);

  const refrescar = async () => { await cargar(); if (onCambio) onCambio(); };

  const aceptar = async (t: Tutoria) => {
    // Si no tiene docente asignado, primero se asigna este docente
    if (!t.tut_docente_id && docenteId) {
      const asign = await asignarDocente(t.tut_id, docenteId);
      if (!asign.result) { alert(asign.message || 'No se pudo asignar.'); return; }
    }
    const res = await cambiarEstadoTutoria(t.tut_id, 'CONFIRMADA');
    if (res.result) refrescar(); else alert(res.message || 'No se pudo confirmar.');
  };

  const rechazar = async (t: Tutoria) => {
    const res = await cambiarEstadoTutoria(t.tut_id, 'CANCELADA');
    if (res.result) refrescar(); else alert(res.message || 'No se pudo cancelar.');
  };

  const finalizar = async (t: Tutoria) => {
    const res = await cambiarEstadoTutoria(t.tut_id, 'ATENDIDA');
    if (res.result) refrescar(); else alert(res.message || 'No se pudo finalizar.');
  };

  const marcarAsistencia = async (t: Tutoria, asistio: boolean) => {
    const res = await registrarAsistencia(t.tut_id, asistio);
    if (res.result) refrescar(); else alert(res.message || 'No se pudo registrar asistencia.');
  };

  return (
    <section className="dashboard-card-panel">
      <h3>Atender Solicitudes de Tutoría</h3>
      <table className="custom-table">
        <thead>
          <tr>
            <th>Asignatura</th>
            <th>Estudiante</th>
            <th>Tema</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {cargando ? (
            <tr><td colSpan={7} className="empty-state">Cargando...</td></tr>
          ) : solicitudes.length > 0 ? (
            solicitudes.map((sol) => (
              <tr key={sol.tut_id}>
                <td>{sol.asignatura}</td>
                <td>{sol.estudiante}</td>
                <td>{sol.tut_tema}</td>
                <td>{sol.tut_fecha}</td>
                <td>{sol.tut_hora_inicio} - {sol.tut_hora_fin}</td>
                <td><span className={`badge badge-${sol.tut_estado.toLowerCase()}`}>{estadoBonito(sol.tut_estado)}</span></td>
                <td>
                  <div className="acciones-container">
                    {(sol.tut_estado === 'SOLICITADA' || sol.tut_estado === 'PENDIENTE') && (
                      <>
                        <button className="btn-aceptar" onClick={() => aceptar(sol)}>Aceptar</button>
                        <button className="btn-rechazar" onClick={() => rechazar(sol)}>Rechazar</button>
                      </>
                    )}
                    {sol.tut_estado === 'CONFIRMADA' && (
                      <>
                        <button className="btn-finalizar" onClick={() => finalizar(sol)}>Finalizar</button>
                        <button className="btn-aceptar" onClick={() => marcarAsistencia(sol, true)}>Asistió</button>
                        <button className="btn-rechazar" onClick={() => marcarAsistencia(sol, false)}>No asistió</button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan={7} className="empty-state">No hay solicitudes pendientes.</td></tr>
          )}
        </tbody>
      </table>
    </section>
  );
}
