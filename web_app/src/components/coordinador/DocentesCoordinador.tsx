import { useState, useEffect } from 'react';
import Modal from '../Modal';
import { obtenerDocentes, obtenerTutorias, obtenerParalelos, obtenerAsignaturas, obtenerCarreras, obtenerFacultades } from '../../lib/api';

export default function DocentesCoordinador({ onVolver }) {
  const [docentes, setDocentes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroFacultad, setFiltroFacultad] = useState('Todas');
  const [seleccionado, setSeleccionado] = useState(null);

  useEffect(() => {
    (async () => {
      const [docs, tuts, pars, asigs, cars, facs] = await Promise.all([
        obtenerDocentes(), obtenerTutorias(), obtenerParalelos(),
        obtenerAsignaturas(), obtenerCarreras(), obtenerFacultades(),
      ]);
      setDocentes(docs.map((d) => {
        const suyos = pars.filter((p) => p.par_docente_id === d.doc_id);
        const materias = [...new Set(suyos.map((p) => p.asi_name))];
        let facultad = '-';
        if (suyos.length > 0) {
          const asig = asigs.find((a) => a.asi_id === suyos[0].par_asignatura_id);
          const car = cars.find((c) => c.car_id === asig?.asi_carrera_id);
          facultad = facs.find((f) => f.fac_id === car?.car_facultad_id)?.fac_name || '-';
        }
        const atendidas = tuts.filter((t) => t.tut_docente_id === d.doc_id && t.tut_estado === 'ATENDIDA').length;
        return {
          id: d.doc_id, nombre: `${d.doc_nombres} ${d.doc_apellidos}`, titulo: '',
          email: d.doc_correo, facultad,
          especialidad: materias.length ? materias.join(', ') : 'Sin materias asignadas',
          tutoriasAtendidas: atendidas, estado: 'Activo',
        };
      }));
    })();
  }, []);

  const facultadesDisponibles = ['Todas', ...new Set(docentes.map(d => d.facultad))];

  const docentesFiltrados = docentes.filter(d => {
    const coincideBusqueda =
      d.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      d.email.toLowerCase().includes(busqueda.toLowerCase()) ||
      d.especialidad.toLowerCase().includes(busqueda.toLowerCase());
    const coincideFacultad = filtroFacultad === 'Todas' || d.facultad === filtroFacultad;
    return coincideBusqueda && coincideFacultad;
  });

  return (
    <div>

    {/* Encabezado */}

    <div className="doc-header">

        <div>

            <h2 className="doc-title">Docentes</h2>

            <p className="doc-subtitle">
                Listado de docentes registrados en el sistema.
            </p>

        </div>

        <button
            onClick={onVolver}
            className="doc-btn-volver"
        >
            <i className="bi bi-arrow-left"></i>
            Volver
        </button>

    </div>

    {/* Toolbar */}

    <div className="doc-toolbar">

        <div className="doc-filtros">

            {facultadesDisponibles.map(f => (

                <button
                    key={f}
                    onClick={() => setFiltroFacultad(f)}
                    className={`doc-filtro-btn ${filtroFacultad === f ? "activo" : ""}`}
                >
                    {f === "Todas" ? f : f.replace("Facultad de ", "")}
                </button>

            ))}

        </div>

        <div className="doc-search">

            <i className="bi bi-search"></i>

            <input
                type="text"
                placeholder="Buscar docente..."
                value={busqueda}
                onChange={e => setBusqueda(e.target.value)}
            />

        </div>

    </div>

    {/* Tabla */}

    <div className="doc-table-container">

        <table className="doc-table">

            <thead>

                <tr>

                    {['#', 'Nombre', 'Correo', 'Especialidad', 'Tutorías', 'Estado', 'Detalle'].map(h => (
                        <th key={h}>{h}</th>
                    ))}

                </tr>

            </thead>

            <tbody>

                {docentesFiltrados.length > 0 ? (

                    docentesFiltrados.map((d, i) => (

                        <tr key={d.id}>

                            <td>{i + 1}</td>

                            <td className="doc-bold">
                                {d.titulo} {d.nombre}
                            </td>

                            <td className="doc-muted">
                                {d.email}
                            </td>

                            <td>{d.especialidad}</td>

                            <td>
                                <span className="badge badge-purple">
                                    {d.tutoriasAtendidas}
                                </span>
                            </td>

                            <td>

                                <span className={`badge ${d.estado === "Activo"
                                        ? "badge-activo"
                                        : "badge-inactivo"
                                    }`}
                                >
                                    {d.estado}
                                </span>

                            </td>

                            <td>

                                <button
                                    className="btn-detalle"
                                    title="Ver detalle"
                                    onClick={() => setSeleccionado(d)}
                                >
                                    <i className="bi bi-eye"></i>
                                </button>

                            </td>

                        </tr>

                    ))

                ) : (

                    <tr>

                        <td colSpan={7} className="doc-empty">
                            No se encontraron docentes.
                        </td>

                    </tr>

                )}

            </tbody>

        </table>

    </div>

    {/* Modal */}

    <Modal
        isOpen={!!seleccionado}
        onClose={() => setSeleccionado(null)}
        titulo="Detalle del Docente"
    >

        {seleccionado && (

            <div className="doc-modal">

                <div className="doc-avatar-card">

                    <div className="doc-avatar">
                        <i className="bi bi-person-badge"></i>
                    </div>

                    <div className="doc-avatar-info">

                        <div className="doc-avatar-nombre">
                            {seleccionado.titulo} {seleccionado.nombre}
                        </div>

                        <div className="doc-avatar-email">
                            {seleccionado.email}
                        </div>

                    </div>

                    <span
                        className={`badge doc-estado ${seleccionado.estado === "Activo"
                                ? "badge-activo"
                                : "badge-inactivo"
                            }`}
                    >
                        {seleccionado.estado}
                    </span>

                </div>

                <div className="doc-grid">

                    {[
                        { label: 'Facultad', valor: seleccionado.facultad, icono: 'bi-building' },
                        { label: 'Especialidad', valor: seleccionado.especialidad, icono: 'bi-mortarboard' },
                        { label: 'Tutorías atendidas', valor: seleccionado.tutoriasAtendidas, icono: 'bi-calendar-check' },
                        { label: 'Título', valor: seleccionado.titulo, icono: 'bi-award' },
                    ].map((c, i) => (

                        <div
                            key={i}
                            className="doc-card"
                        >

                            <div className="doc-card-label">
                                <i className={`bi ${c.icono}`}></i>
                                {c.label}
                            </div>

                            <div className="doc-card-value">
                                {c.valor}
                            </div>

                        </div>

                    ))}

                </div>

                <div className="form-actions">

                    <button
                        type="button"
                        className="btn-form cancelar"
                        onClick={() => setSeleccionado(null)}
                    >
                        Cerrar
                    </button>

                </div>

            </div>

        )}

    </Modal>

</div>
  );
}