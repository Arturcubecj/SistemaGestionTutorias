import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { obtenerHorarios } from '../../lib/api';

interface FormProps {
  onCancelar: () => void;
  onExito: (bodyBackend: any) => void;
  estudianteId: number | null;
}

export default function FormularioSolicitud({ onCancelar, onExito, estudianteId }: FormProps) {
  // Horarios de tutoría publicados por los docentes y aún libres
  const [horariosDisponibles, setHorariosDisponibles] = useState<any[]>([]);
  const [asignaturaId, setAsignaturaId] = useState<string>('');
  const [horarioSeleccionado, setHorarioSeleccionado] = useState<string>('');
  const [motivo, setMotivo] = useState<string>('');

  useEffect(() => {
    (async () => {
      const hors = await obtenerHorarios({ disponibles: true });
      setHorariosDisponibles(hors);
    })();
  }, []);

  // 1. Materias que tienen al menos un horario disponible
  const materiasUnicas: any[] = [];
  const vistos = new Set<number>();
  for (const h of horariosDisponibles) {
    if (h.hor_asignatura_id && !vistos.has(h.hor_asignatura_id)) {
      vistos.add(h.hor_asignatura_id);
      materiasUnicas.push({ asi_id: h.hor_asignatura_id, asi_name: h.asi_name });
    }
  }

  // 2. Horarios de la materia elegida
  const horariosFiltrados = horariosDisponibles.filter(
    (h) => String(h.hor_asignatura_id) === asignaturaId
  );

  const manejarCambio = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'asignatura') {
      setAsignaturaId(value);
      setHorarioSeleccionado('');
    } else if (name === 'horarioSeleccionado') {
      setHorarioSeleccionado(value);
    } else if (name === 'motivo') {
      setMotivo(value);
    }
  };

  const manejarEnvio = (e: FormEvent) => {
    e.preventDefault();
    if (!horarioSeleccionado) {
      alert("Por favor, selecciona una franja horaria disponible.");
      return;
    }
    if (!estudianteId) {
      alert("No se encontró tu perfil de estudiante. Vuelve a iniciar sesión.");
      return;
    }

    const h = horariosDisponibles.find((x) => String(x.hor_id) === horarioSeleccionado);
    if (!h) {
      alert("El horario seleccionado ya no está disponible.");
      return;
    }

    // Body exacto que espera el backend: la reserva ocupa el horario
    // y asigna directamente al docente dueño de la franja.
    onExito({
      tut_estudiante_id: estudianteId,
      tut_asignatura_id: h.hor_asignatura_id,
      tut_horario_id: h.hor_id,
      tut_docente_id: h.hor_docente_id,
      tut_tema: motivo,
      tut_descripcion: motivo,
      tut_fecha: h.hor_fecha,
      tut_hora_inicio: h.hor_hora_inicio,
      tut_hora_fin: h.hor_hora_fin,
      tut_modalidad: h.hor_modalidad || 'PRESENCIAL',
    });
  };

  return (
    <form className="form-tutoria" onSubmit={manejarEnvio}>

      <div className="form-group">
        <label htmlFor="asignatura">Asignatura</label>
        <select
          id="asignatura"
          name="asignatura"
          className="form-control"
          value={asignaturaId}
          onChange={manejarCambio}
          required
        >
          <option value="">Selecciona la Materia</option>
          {materiasUnicas.length > 0 ? (
            materiasUnicas.map((m) => (
              <option key={m.asi_id} value={m.asi_id}>{m.asi_name}</option>
            ))
          ) : (
            <option disabled>No hay materias con horarios disponibles</option>
          )}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="horarioSeleccionado">Horarios Disponibles</label>
        <select
          id="horarioSeleccionado"
          name="horarioSeleccionado"
          className="form-control"
          value={horarioSeleccionado}
          onChange={manejarCambio}
          required
          disabled={!asignaturaId}
        >
          <option value="">Selecciona un horario disponible</option>
          {horariosFiltrados.length > 0 ? (
            horariosFiltrados.map((h) => (
              <option key={h.hor_id} value={h.hor_id}>
                {h.hor_fecha} (De {h.hor_hora_inicio} a {h.hor_hora_fin}) — {h.docente}
              </option>
            ))
          ) : (
            <option disabled>
              {asignaturaId ? "No hay franjas para esta materia" : "Primero selecciona una materia"}
            </option>
          )}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="motivo">Motivo o Duda Académica</label>
        <textarea
          id="motivo"
          name="motivo"
          className="form-control"
          placeholder="Describe brevemente el tema que deseas revisar"
          value={motivo}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-form cancelar" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-form enviar">Enviar Solicitud</button>
      </div>
    </form>
  );
}
