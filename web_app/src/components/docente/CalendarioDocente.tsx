import React from 'react';
import { Tutoria } from '../../pages/dashboards/estudiante';

interface Props {
  solicitudes?: Tutoria[];
}

export default function CalendarioDocente({ solicitudes = [] }: Props) {
  const confirmadas = solicitudes.filter((t) => t.tut_estado === 'CONFIRMADA');

  return (
    <div className="calendario-wrapper">
      <div className="calendario-header-bar">
        <div>
          <h2>Mi Calendario de Tutorías</h2>
          <p className="calendario-subtitle">Tutorías confirmadas que debes atender.</p>
        </div>
      </div>

      <div className="tabla-ug-container">
        <table className="tabla-ug">
          <thead>
            <tr>
              <th>ASIGNATURA</th>
              <th>ESTUDIANTE</th>
              <th>TEMA</th>
              <th>FECHA</th>
              <th>HORARIO</th>
              <th>MODALIDAD</th>
            </tr>
          </thead>
          <tbody>
            {confirmadas.length > 0 ? (
              confirmadas.map((t) => (
                <tr key={t.tut_id}>
                  <td>{t.asignatura}</td>
                  <td>{t.estudiante}</td>
                  <td>{t.tut_tema}</td>
                  <td>{t.tut_fecha}</td>
                  <td>{t.tut_hora_inicio} - {t.tut_hora_fin}</td>
                  <td>{t.tut_modalidad}</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 20 }}>No tienes tutorías confirmadas.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
