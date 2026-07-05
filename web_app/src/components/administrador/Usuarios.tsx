import { useState, useEffect, useCallback } from 'react';
import Modal from '../Modal';
import NuevoUsuario from './seguridad/NuevoUsuario';
import EliminarUsuario from './seguridad/EliminarUsuario';
import CambiarRol from './seguridad/CambiarRol';
import {
  obtenerUsuarios, crearUsuario, eliminarUsuario,
  obtenerRoles, obtenerUserRoles, asignarRolUsuario, quitarRolUsuario,
  obtenerEstudiantes, obtenerDocentes, actualizarEstudiante, actualizarDocente,
} from '../../lib/api';

// Backend maneja roles en MAYUSCULAS; la interfaz los muestra capitalizados.
const ROL_BONITO = {
  ADMINISTRADOR: 'Administrador',
  COORDINADOR: 'Coordinador',
  DOCENTE: 'Docente',
  ESTUDIANTE: 'Estudiante',
};

const rolCssClass = {
  Administrador: 'badge-rol--administrador',
  Coordinador:   'badge-rol--coordinador',
  Docente:       'badge-rol--docente',
  Estudiante:    'badge-rol--estudiante',
};

const filtroRolCssClass = {
  Todos:         'active--todos',
  Administrador: 'active--administrador',
  Coordinador:   'active--coordinador',
  Docente:       'active--docente',
  Estudiante:    'active--estudiante',
};

export default function SeguridadPage() {
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [rolesCatalogo, setRolesCatalogo] = useState<any[]>([]);
  const [userRoles, setUserRoles] = useState<any[]>([]);
  const [estudiantesSinCuenta, setEstudiantesSinCuenta] = useState<any[]>([]);
  const [docentesSinCuenta, setDocentesSinCuenta] = useState<any[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroRol, setFiltroRol] = useState('Todos');
  const [modalAbierto, setModalAbierto] = useState(null);
  const [seleccionado, setSeleccionado] = useState<any>(null);
  const [cargando, setCargando] = useState(true);

  const roles = ['Todos', 'Administrador', 'Coordinador', 'Docente', 'Estudiante'];

  const cargar = useCallback(async () => {
    setCargando(true);
    const [usrs, rls, urs, ests, docs] = await Promise.all([
      obtenerUsuarios(), obtenerRoles(), obtenerUserRoles(),
      obtenerEstudiantes(), obtenerDocentes(),
    ]);
    setUsuarios(usrs);
    setRolesCatalogo(rls);
    setUserRoles(urs);
    // Personas del académico que aún NO tienen cuenta vinculada
    setEstudiantesSinCuenta(ests.filter((e: any) => !e.est_user_id).map((e: any) => ({
      id: e.est_id, nombre: `${e.est_nombres} ${e.est_apellidos}`, cedula: e.est_cedula, _raw: e,
    })));
    setDocentesSinCuenta(docs.filter((d: any) => !d.doc_user_id).map((d: any) => ({
      id: d.doc_id, nombre: `${d.doc_nombres} ${d.doc_apellidos}`, cedula: d.doc_cedula, _raw: d,
    })));
    setCargando(false);
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  // Rol real de cada usuario cruzando tb_user_rol con tb_rol
  const rolDeUsuario = (usrId: number): string => {
    const rel = userRoles.find((ur: any) => ur.uro_user_id === usrId);
    if (!rel) return '-';
    // El GET de user-rol ya trae rol_name por el JOIN del backend
    const nombre = rel.rol_name || rolesCatalogo.find((r: any) => r.rol_id === rel.uro_rol_id)?.rol_name;
    return ROL_BONITO[nombre] || nombre || '-';
  };

  const rolIdPorNombre = (nombreMayuscula: string): number | null =>
    rolesCatalogo.find((r: any) => r.rol_name === nombreMayuscula)?.rol_id || null;

  const usuariosFiltrados = usuarios.filter((u: any) => {
    const rol = rolDeUsuario(u.usr_id);
    const coincideBusqueda =
      (u.usr_name || '').toLowerCase().includes(busqueda.toLowerCase()) ||
      (u.usr_login || '').toLowerCase().includes(busqueda.toLowerCase());
    const coincideRol = filtroRol === 'Todos' || rol === filtroRol;
    return coincideBusqueda && coincideRol;
  });

  const cerrarModal = () => { setModalAbierto(null); setSeleccionado(null); };
  const abrirCambiarRol = (u) => { setSeleccionado(u); setModalAbierto('cambiarRol'); };
  const abrirEliminar = (u) => { setSeleccionado(u); setModalAbierto('eliminar'); };

  // Orquesta: crear usuario -> asignar rol -> vincular en académico (si aplica)
  const manejarNuevoUsuario = async (datos: any) => {
    let login = '', nombre = '', mail = '', password = '', rolBackend = '';

    if (datos.tipo === 'Estudiante' || datos.tipo === 'Docente') {
      const p = datos.persona;
      login = p.cedula;
      password = p.cedula;
      nombre = p.nombre;
      mail = p._raw.est_correo || p._raw.doc_correo || `${p.cedula}@ug.edu.ec`;
      rolBackend = datos.tipo === 'Estudiante' ? 'ESTUDIANTE' : 'DOCENTE';
    } else {
      login = datos.usuario;
      password = datos.contrasena;
      nombre = datos.nombre;
      mail = datos.usuario.includes('@') ? datos.usuario : `${datos.usuario}@ug.edu.ec`;
      rolBackend = datos.tipo === 'Coordinador' ? 'COORDINADOR' : 'ADMINISTRADOR';
    }

    // 1. Crear la cuenta
    const resU = await crearUsuario({ usr_login: login, usr_name: nombre, usr_mail: mail, usr_password: password });
    if (!resU.result) { alert(resU.message || 'No se pudo crear el usuario.'); return; }

    // 2. Obtener el id del usuario recién creado
    let nuevoId = typeof resU.data === 'number' ? resU.data : null;
    if (!nuevoId) {
      const lista = await obtenerUsuarios();
      nuevoId = lista.find((u: any) => u.usr_login === login)?.usr_id || null;
    }
    if (!nuevoId) { alert('La cuenta se creó pero no se pudo asignar el rol. Asígnalo manualmente.'); cerrarModal(); cargar(); return; }

    // 3. Asignar el rol
    const rolId = rolIdPorNombre(rolBackend);
    if (rolId) {
      const resR = await asignarRolUsuario(nuevoId, rolId);
      if (!resR.result) alert(resR.message || 'La cuenta se creó pero falló la asignación del rol.');
    }

    // 4. Vincular la cuenta con el registro académico
    if (datos.tipo === 'Estudiante') {
      const e = datos.persona._raw;
      await actualizarEstudiante({ est_id: e.est_id, est_user_id: nuevoId, est_cedula: e.est_cedula, est_nombres: e.est_nombres, est_apellidos: e.est_apellidos, est_correo: e.est_correo, est_telefono: e.est_telefono, est_carrera_id: e.est_carrera_id, est_nivel: e.est_nivel });
    } else if (datos.tipo === 'Docente') {
      const d = datos.persona._raw;
      await actualizarDocente({ doc_id: d.doc_id, doc_user_id: nuevoId, doc_cedula: d.doc_cedula, doc_nombres: d.doc_nombres, doc_apellidos: d.doc_apellidos, doc_correo: d.doc_correo, doc_telefono: d.doc_telefono });
    }

    cerrarModal();
    cargar();
  };

  const manejarCambiarRol = async (nuevoRolBonito: string) => {
    const nombreBackend = Object.keys(ROL_BONITO).find((k) => ROL_BONITO[k] === nuevoRolBonito) || nuevoRolBonito;
    const rolId = rolIdPorNombre(nombreBackend);
    if (!rolId) { alert('Rol no encontrado.'); return; }
    // Quitar el rol actual y asignar el nuevo
    const rel = userRoles.find((ur: any) => ur.uro_user_id === seleccionado.usr_id);
    if (rel) await quitarRolUsuario(rel.uro_id);
    const res = await asignarRolUsuario(seleccionado.usr_id, rolId);
    if (res.result) { cerrarModal(); cargar(); }
    else alert(res.message || 'No se pudo cambiar el rol.');
  };

  const manejarEliminar = async () => {
    const res = await eliminarUsuario(seleccionado.usr_id);
    if (res.result) { cerrarModal(); cargar(); }
    else alert(res.message || 'No se pudo eliminar el usuario.');
  };

  return (
    <div className="dashboard-layout">
      <div className="dashboard-viewport">
        <main className="main-content-body">

          {/* Encabezado */}
          <div className="seg-header">
            <div>
              <h2 className="seg-title">Usuarios</h2>
              <p className="seg-subtitle">Gestión de cuentas de acceso al sistema.</p>
            </div>
            <button className="btn-nuevo-usuario" onClick={() => setModalAbierto('nuevo')}>
              <i className="bi bi-plus-lg"></i> Nuevo Usuario
            </button>
          </div>

          {/* Toolbar */}
          <div className="seg-toolbar">
            <div className="filtros-rol">
              {roles.map(rol => (
                <button
                  key={rol}
                  onClick={() => setFiltroRol(rol)}
                  className={`filtro-rol-btn ${filtroRol === rol ? filtroRolCssClass[rol] : ''}`}
                >
                  {rol}
                </button>
              ))}
            </div>
            <div className="search-box">
              <i className="bi bi-search"></i>
              <input
                type="text"
                placeholder="Buscar usuario..."
                value={busqueda}
                onChange={e => setBusqueda(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          {/* Tabla */}
          <div className="table-wrapper">
            <table className="report-table">
              <thead>
                <tr>
                  {['#', 'Nombre', 'Usuario', 'Rol', 'Estado', 'Fecha Creación', 'Acciones'].map(h => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cargando ? (
                  <tr className="empty-row"><td colSpan={7}>Cargando...</td></tr>
                ) : usuariosFiltrados.length > 0 ? usuariosFiltrados.map((u: any, i: number) => {
                  const rol = rolDeUsuario(u.usr_id);
                  return (
                  <tr key={u.usr_id}>
                    <td>{i + 1}</td>
                    <td className="td-bold">{u.usr_name}</td>
                    <td className="td-muted">{u.usr_login}</td>
                    <td>
                      <span className={`badge ${rolCssClass[rol] || ''}`}>{rol}</span>
                    </td>
                    <td>
                      <span className="badge badge-estado--activo">Activo</span>
                    </td>
                    <td className="td-fecha">{(u.usr_created_date || '').substring(0, 10)}</td>
                    <td>
                      <div className="acciones-cell">
                        {(rol === 'Docente' || rol === 'Coordinador') ? (
                          <button
                            className="btn-accion btn-accion--rol"
                            title="Cambiar rol"
                            onClick={() => abrirCambiarRol(u)}
                          >
                            <i className="bi bi-arrow-left-right"></i>
                          </button>
                        ) : (
                          <div className="btn-accion-placeholder"></div>
                        )}
                        <button
                          className="btn-accion btn-accion--eliminar"
                          title="Eliminar"
                          onClick={() => abrirEliminar(u)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                  );
                }) : (
                  <tr className="empty-row">
                    <td colSpan={7}>No se encontraron usuarios.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </main>
      </div>

      <Modal isOpen={modalAbierto === 'nuevo'} onClose={cerrarModal} titulo="Nuevo Usuario">
        <NuevoUsuario estudiantes={estudiantesSinCuenta} docentes={docentesSinCuenta} onGuardar={manejarNuevoUsuario} onCancelar={cerrarModal} />
      </Modal>

      <Modal isOpen={modalAbierto === 'cambiarRol'} onClose={cerrarModal} titulo="Cambiar Rol">
        <CambiarRol usuario={seleccionado} rolActual={seleccionado ? rolDeUsuario(seleccionado.usr_id) : ''} onConfirmar={manejarCambiarRol} onCancelar={cerrarModal} />
      </Modal>

      <Modal isOpen={modalAbierto === 'eliminar'} onClose={cerrarModal} titulo="Eliminar Usuario">
        <EliminarUsuario usuario={seleccionado} onConfirmar={manejarEliminar} onCancelar={cerrarModal} />
      </Modal>
    </div>
  );
}
