// ============================================================================
// lib/api.ts - Cliente HTTP del frontend hacia ws_seguridad (puerto 1001)
// El token JWT viaja en el header 'tokenapp' (patrón de la materia).
// ============================================================================

const WS_SEGURIDAD =
  process.env.NEXT_PUBLIC_WS_SEGURIDAD || 'http://localhost:1001';

// El backend devuelve roles en mayúsculas (tb_rol.rol_name);
// el frontend enruta con nombres en minúscula. Este mapa los traduce.
const ROL_MAP: Record<string, string> = {
  ADMINISTRADOR: 'admin',
  COORDINADOR: 'coordinador',
  DOCENTE: 'docente',
  ESTUDIANTE: 'estudiante',
};

export interface LoginResponse {
  result: boolean;
  rol?: string;
  message?: string;
}

interface ApiResponse {
  result: boolean;
  message: string;
  data: any;
  status_code: number;
}

// ------------------------- Sesión -------------------------

export function getToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
}

export function getUser(): any | null {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    return null;
  }
}

export function getRoles(): any[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem('roles') || '[]');
  } catch {
    return [];
  }
}

function limpiarSesion(): void {
  if (typeof window !== 'undefined') {
    localStorage.clear();
  }
}

// ------------------------- HTTP genérico -------------------------
// Para consumir cualquier endpoint de ws_seguridad con el token incluido.

export async function apiSeguridad(
  path: string,
  options: { method?: string; body?: any } = {}
): Promise<ApiResponse> {
  const { method = 'GET', body } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const token = getToken();
  if (token) headers['tokenapp'] = token;

  let res: Response;
  try {
    res = await fetch(`${WS_SEGURIDAD}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    return {
      result: false,
      message:
        'No se pudo conectar con el servicio de seguridad. Verifica que ws_seguridad esté en ejecución (puerto 1001).',
      data: null,
      status_code: 0,
    };
  }

  let json: ApiResponse;
  try {
    json = await res.json();
  } catch {
    json = {
      result: false,
      message: `Respuesta inválida del servidor (${res.status})`,
      data: null,
      status_code: res.status,
    };
  }

  // Token vencido o revocado: cerrar sesión y volver al login
  if (
    res.status === 401 &&
    typeof window !== 'undefined' &&
    !path.includes('/login')
  ) {
    limpiarSesion();
    window.location.href = '/login?expirado=1';
  }

  return json;
}

// ------------------------- Autenticación -------------------------

export async function login(
  usuario: string,
  clave: string
): Promise<LoginResponse> {
  const res = await apiSeguridad('/security/login', {
    method: 'POST',
    body: { login_user: usuario, login_password: clave },
  });

  if (res.result && res.data?.token) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('roles', JSON.stringify(res.data.roles || []));
    }

    // Traducir el primer rol del backend al nombre que usan las rutas del front
    const rolesBackend: string[] = (res.data.roles || []).map(
      (r: any) => r.rol_name
    );
    const rolFront = rolesBackend.map((r) => ROL_MAP[r]).find(Boolean);

    // Resolver el perfil académico (est_id / doc_id) para estudiantes y docentes.
    // No bloquea el login si falla (ej. un admin no tiene perfil académico).
    try {
      await cargarPerfilAcademico();
    } catch {
      /* el usuario puede no tener perfil académico (admin, coordinador) */
    }

    if (rolFront) {
      return { result: true, rol: rolFront };
    }
    return {
      result: false,
      message: 'Tu usuario no tiene un rol asignado en el sistema.',
    };
  }

  return {
    result: false,
    message: res.message || 'Usuario o contraseña incorrectos',
  };
}

export async function logout(): Promise<void> {
  try {
    // Revoca el token en el servidor (queda en tb_token_revocado)
    await apiSeguridad('/security/logout', { method: 'POST', body: {} });
  } catch {
    // Si el servicio no responde, igual cerramos la sesión local
  } finally {
    limpiarSesion();
  }
}

// ============================================================================
// ws_academico (puerto 1002) - CRUDs de la administración académica
// ============================================================================

const WS_ACADEMICO =
  process.env.NEXT_PUBLIC_WS_ACADEMICO || 'http://localhost:1002';

// Cliente HTTP genérico hacia ws_academico, con el token en el header tokenapp.
export async function apiAcademico(
  path: string,
  options: { method?: string; body?: any } = {}
): Promise<ApiResponse> {
  const { method = 'GET', body } = options;

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['tokenapp'] = token;

  let res: Response;
  try {
    res = await fetch(`${WS_ACADEMICO}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    return {
      result: false,
      message:
        'No se pudo conectar con el servicio académico. Verifica que ws_academico esté en ejecución (puerto 1002).',
      data: null,
      status_code: 0,
    };
  }

  let json: ApiResponse;
  try {
    json = await res.json();
  } catch {
    json = {
      result: false,
      message: `Respuesta inválida del servidor (${res.status})`,
      data: null,
      status_code: res.status,
    };
  }

  if (res.status === 401 && typeof window !== 'undefined') {
    limpiarSesion();
    window.location.href = '/login?expirado=1';
  }

  return json;
}

// El "created_by / modified_by / deleted_by" usa el login del usuario en sesión.
function usuarioActual(): string {
  const u = getUser();
  return (u && (u.usr_login || u.usr_name)) || 'web';
}

// Resuelve el perfil académico (est_id / doc_id) del usuario logueado a partir
// de su usr_id, cruzando contra la lista de estudiantes/docentes del académico.
// Se cachea en localStorage para no repetir la consulta en cada pantalla.
export function getPerfil(): any | null {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(localStorage.getItem('perfil_academico') || 'null');
  } catch {
    return null;
  }
}

export async function cargarPerfilAcademico(): Promise<any | null> {
  const user = getUser();
  if (!user?.usr_id) return null;

  // Import diferido para evitar dependencia circular con las funciones de académico
  const [estudiantes, docentes] = await Promise.all([
    crudObtener('estudiante').catch(() => []),
    crudObtener('docente').catch(() => []),
  ]);

  const est = estudiantes.find((e: any) => e.est_user_id === user.usr_id);
  const doc = docentes.find((d: any) => d.doc_user_id === user.usr_id);

  const perfil = { ...(est || {}), ...(doc || {}) };
  if (typeof window !== 'undefined') {
    localStorage.setItem('perfil_academico', JSON.stringify(perfil));
  }
  return perfil;
}

// Devuelve el arreglo de datos, o [] si algo falla (para usar directo en el useState).
function listaData(res: ApiResponse): any[] {
  return res.result && Array.isArray(res.data) ? res.data : [];
}

// ---------- Genérico CRUD (todas las entidades siguen el mismo patrón) ----------

async function crudObtener(recurso: string): Promise<any[]> {
  return listaData(await apiAcademico(`/academico/${recurso}`));
}

async function crudCrear(recurso: string, prefijo: string, datos: any): Promise<ApiResponse> {
  return apiAcademico(`/academico/${recurso}`, {
    method: 'POST',
    body: { ...datos, [`${prefijo}_created_by`]: usuarioActual() },
  });
}

async function crudActualizar(recurso: string, prefijo: string, datos: any): Promise<ApiResponse> {
  return apiAcademico(`/academico/${recurso}`, {
    method: 'PUT',
    body: { ...datos, [`${prefijo}_modified_by`]: usuarioActual() },
  });
}

async function crudEliminar(recurso: string, prefijo: string, id: number): Promise<ApiResponse> {
  return apiAcademico(`/academico/${recurso}`, {
    method: 'DELETE',
    body: { [`${prefijo}_id`]: id, [`${prefijo}_deleted_by`]: usuarioActual() },
  });
}

// ---------- Facultades (ADM-R01) ----------
export const obtenerFacultades = () => crudObtener('facultad');
export const crearFacultad = (d: any) => crudCrear('facultad', 'fac', d);
export const actualizarFacultad = (d: any) => crudActualizar('facultad', 'fac', d);
export const eliminarFacultad = (id: number) => crudEliminar('facultad', 'fac', id);

// ---------- Carreras (ADM-R02) ----------
export const obtenerCarreras = () => crudObtener('carrera');
export const crearCarrera = (d: any) => crudCrear('carrera', 'car', d);
export const actualizarCarrera = (d: any) => crudActualizar('carrera', 'car', d);
export const eliminarCarrera = (id: number) => crudEliminar('carrera', 'car', id);

// ---------- Asignaturas (ADM-R03) ----------
export const obtenerAsignaturas = () => crudObtener('asignatura');
export const crearAsignatura = (d: any) => crudCrear('asignatura', 'asi', d);
export const actualizarAsignatura = (d: any) => crudActualizar('asignatura', 'asi', d);
export const eliminarAsignatura = (id: number) => crudEliminar('asignatura', 'asi', id);

// ---------- Periodos (ADM-R04) ----------
export const obtenerPeriodos = () => crudObtener('periodo');
export const crearPeriodo = (d: any) => crudCrear('periodo', 'prd', d);
export const actualizarPeriodo = (d: any) => crudActualizar('periodo', 'prd', d);
export const eliminarPeriodo = (id: number) => crudEliminar('periodo', 'prd', id);

// ---------- Docentes (ADM-R05) ----------
export const obtenerDocentes = () => crudObtener('docente');
export const crearDocente = (d: any) => crudCrear('docente', 'doc', d);
export const actualizarDocente = (d: any) => crudActualizar('docente', 'doc', d);
export const eliminarDocente = (id: number) => crudEliminar('docente', 'doc', id);

// ---------- Estudiantes (ADM-R06) ----------
export const obtenerEstudiantes = () => crudObtener('estudiante');
export const crearEstudiante = (d: any) => crudCrear('estudiante', 'est', d);
export const actualizarEstudiante = (d: any) => crudActualizar('estudiante', 'est', d);
export const eliminarEstudiante = (id: number) => crudEliminar('estudiante', 'est', id);

// ---------- Paralelos / Cursos (ADM-R07) ----------
export const obtenerParalelos = () => crudObtener('paralelo');
export const crearParalelo = (d: any) => crudCrear('paralelo', 'par', d);
export const actualizarParalelo = (d: any) => crudActualizar('paralelo', 'par', d);
export const eliminarParalelo = (id: number) => crudEliminar('paralelo', 'par', id);

// ============================================================================
// ws_tutorias (puerto 1003) - Solicitudes, estados, bitácora, seguimiento
// ============================================================================

const WS_TUTORIAS =
  process.env.NEXT_PUBLIC_WS_TUTORIAS || 'http://localhost:1003';


// ============================================================================
// ws_chatbot (puerto 1004)
// ============================================================================

const WS_CHATBOT =
  process.env.NEXT_PUBLIC_WS_CHATBOT || 'http://localhost:5001';

// Cliente HTTP genérico hacia ws_tutorias, con el token en el header tokenapp.
export async function apiTutorias(
  path: string,
  options: { method?: string; body?: any } = {}
): Promise<ApiResponse> {
  const { method = 'GET', body } = options;

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['tokenapp'] = token;

  let res: Response;
  try {
    res = await fetch(`${WS_TUTORIAS}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    return {
      result: false,
      message:
        'No se pudo conectar con el servicio de tutorías. Verifica que ws_tutorias esté en ejecución (puerto 1003).',
      data: null,
      status_code: 0,
    };
  }

  let json: ApiResponse;
  try {
    json = await res.json();
  } catch {
    json = { result: false, message: `Respuesta inválida del servidor (${res.status})`, data: null, status_code: res.status };
  }

  if (res.status === 401 && typeof window !== 'undefined') {
    limpiarSesion();
    window.location.href = '/login?expirado=1';
  }

  return json;
}

// El backend maneja estados en MAYUSCULAS; el frontend los muestra capitalizados.
export const ESTADOS_BACKEND = {
  SOLICITADA: 'Solicitada',
  PENDIENTE: 'Pendiente',
  CONFIRMADA: 'Confirmada',
  ATENDIDA: 'Atendida',
  CANCELADA: 'Cancelada',
  NO_ASISTIDA: 'No asistida',
} as const;

export function estadoBonito(estadoBackend: string): string {
  return (ESTADOS_BACKEND as any)[estadoBackend] || estadoBackend;
}

// ---------- Solicitudes de tutoría (TUT-R01) ----------
// Filtros opcionales: por estudiante, por docente, o por estado.
export async function obtenerTutorias(filtros: { estudianteId?: number; docenteId?: number; estado?: string } = {}): Promise<any[]> {
  const qs = new URLSearchParams();
  if (filtros.estudianteId) qs.append('tut_estudiante_id', String(filtros.estudianteId));
  if (filtros.docenteId) qs.append('tut_docente_id', String(filtros.docenteId));
  if (filtros.estado) qs.append('tut_estado', filtros.estado);
  const s = qs.toString();
  return listaData(await apiTutorias(`/tutoria/solicitud${s ? '?' + s : ''}`));
}

export async function crearSolicitudTutoria(datos: any): Promise<ApiResponse> {
  return apiTutorias('/tutoria/solicitud', {
    method: 'POST',
    body: { ...datos, tut_created_by: usuarioActual() },
  });
}

// ---------- Disponibilidad docente (TUT-R02) ----------
export async function consultarDisponibilidad(docenteId: number, fecha: string): Promise<any[]> {
  return listaData(await apiTutorias(`/tutoria/disponibilidad?docente_id=${docenteId}&fecha=${fecha}`));
}

// ---------- Asignación de docente (TUT-R03) ----------
export async function asignarDocente(tutId: number, docenteId: number): Promise<ApiResponse> {
  return apiTutorias('/tutoria/asignar', {
    method: 'POST',
    body: { tut_id: tutId, tut_docente_id: docenteId, tut_modified_by: usuarioActual() },
  });
}

// ---------- Cambio de estado (TUT-R04 / R07) ----------
export async function cambiarEstadoTutoria(tutId: number, nuevoEstado: string): Promise<ApiResponse> {
  return apiTutorias('/tutoria/estado', {
    method: 'PUT',
    body: { tut_id: tutId, tut_estado: nuevoEstado, tut_modified_by: usuarioActual() },
  });
}

// ---------- Registro de asistencia (TUT-R05) ----------
export async function registrarAsistencia(tutId: number, asistio: boolean): Promise<ApiResponse> {
  return apiTutorias('/tutoria/asistencia', {
    method: 'PUT',
    body: { tut_id: tutId, tut_asistencia: asistio, tut_modified_by: usuarioActual() },
  });
}

// ---------- Bitácora de atención (TUT-R06) ----------
export async function obtenerBitacoras(): Promise<any[]> {
  return listaData(await apiTutorias('/tutoria/bitacora'));
}

export async function crearBitacora(datos: any): Promise<ApiResponse> {
  return apiTutorias('/tutoria/bitacora', {
    method: 'POST',
    body: { ...datos, bit_created_by: usuarioActual() },
  });
}

// ---------- Seguimiento de casos (TUT-R08) ----------
export async function obtenerSeguimientos(): Promise<any[]> {
  return listaData(await apiTutorias('/tutoria/seguimiento'));
}

export async function crearSeguimiento(datos: any): Promise<ApiResponse> {
  return apiTutorias('/tutoria/seguimiento', {
    method: 'POST',
    body: { ...datos, seg_created_by: usuarioActual() },
  });
}

// ---------- Reportes de tutorías (TUT-R09 / R10 / R11) ----------
export async function reporteTutorias(tipo: string): Promise<any[]> {
  return listaData(await apiTutorias(`/tutoria/reporte?tipo=${tipo}`));
}

// ---------- Notificaciones internas (TUT-R12) ----------
export async function obtenerNotificaciones(): Promise<any[]> {
  return listaData(await apiTutorias('/tutoria/notificacion'));
}

// ============================================================================
// Flujo de tutorías por materia con reserva de horarios
// Coordinador asigna materias (paralelos) → Docente publica horarios de
// tutoría por materia y fecha → Estudiante reserva y el horario queda ocupado.
// ============================================================================

// Horarios (viven en ws_academico). Filtros: por docente, por materia, solo libres.
export async function obtenerHorarios(filtros: { docenteId?: number; asignaturaId?: number; disponibles?: boolean } = {}): Promise<any[]> {
  const qs = new URLSearchParams();
  if (filtros.docenteId) qs.append('hor_docente_id', String(filtros.docenteId));
  if (filtros.asignaturaId) qs.append('hor_asignatura_id', String(filtros.asignaturaId));
  if (filtros.disponibles) qs.append('disponibles', '1');
  const s = qs.toString();
  return listaData(await apiAcademico(`/academico/horario${s ? '?' + s : ''}`));
}

export async function crearHorario(datos: any): Promise<ApiResponse> {
  return apiAcademico('/academico/horario', {
    method: 'POST',
    body: { ...datos, hor_created_by: usuarioActual() },
  });
}

export async function eliminarHorario(id: number): Promise<ApiResponse> {
  return apiAcademico('/academico/horario', {
    method: 'DELETE',
    body: { hor_id: id, hor_deleted_by: usuarioActual() },
  });
}

// Materias asignadas a un docente (los paralelos que el coordinador le creó)
export async function obtenerMateriasDocente(docenteId: number): Promise<any[]> {
  const paralelos = await obtenerParalelos();
  const propios = paralelos.filter((p: any) => p.par_docente_id === docenteId);
  // Sin duplicados por asignatura
  const vistos = new Set<number>();
  const materias: any[] = [];
  for (const p of propios) {
    if (!vistos.has(p.par_asignatura_id)) {
      vistos.add(p.par_asignatura_id);
      materias.push({ asi_id: p.par_asignatura_id, asi_name: p.asi_name || `Asignatura ${p.par_asignatura_id}` });
    }
  }
  return materias;
}

// ============================================================================
// Administración de usuarios y roles (ws_seguridad) - módulo Usuarios del admin
// ============================================================================

export async function obtenerUsuarios(): Promise<any[]> {
  return listaData(await apiSeguridad('/security/user'));
}

export async function crearUsuario(datos: { usr_login: string; usr_name: string; usr_mail: string; usr_password: string }): Promise<ApiResponse> {
  return apiSeguridad('/security/user', {
    method: 'POST',
    body: { ...datos, usr_created_by: usuarioActual() },
  });
}

export async function eliminarUsuario(usrId: number): Promise<ApiResponse> {
  return apiSeguridad('/security/user', {
    method: 'DELETE',
    body: { usr_id: usrId, usr_deleted_by: usuarioActual() },
  });
}

export async function obtenerRoles(): Promise<any[]> {
  return listaData(await apiSeguridad('/security/rol'));
}

export async function obtenerUserRoles(): Promise<any[]> {
  return listaData(await apiSeguridad('/security/user-rol'));
}

export async function asignarRolUsuario(userId: number, rolId: number): Promise<ApiResponse> {
  return apiSeguridad('/security/user-rol', {
    method: 'POST',
    body: { uro_user_id: userId, uro_rol_id: rolId, uro_created_by: usuarioActual() },
  });
}

export async function quitarRolUsuario(uroId: number): Promise<ApiResponse> {
  return apiSeguridad('/security/user-rol', {
    method: 'DELETE',
    body: { uro_id: uroId, uro_deleted_by: usuarioActual() },
  });
}

//AGREGO DEL CHAT BOT
export async function apiChatbot(
  path: string,
  options: { method?: string; body?: any } = {}
): Promise<ApiResponse> {

  const { method = "GET", body } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  const token = getToken();

  if (token) headers["tokenapp"] = token;

  let res: Response;

  try {
    res = await fetch(`${WS_CHATBOT}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    return {
      result: false,
      message: "No se pudo conectar con el chatbot.",
      data: null,
      status_code: 0,
    };
  }

  const json = await res.json();

  return json;
}

export async function enviarMensajeIA(
  message: string,
  chatId: number | null
) {
  const perfil = getPerfil();

  const token = getToken();

  return apiChatbot("/chat", {
    method: "POST",
    body: {
      user_id: perfil?.est_id || perfil?.doc_id,
      chat_id: chatId,
      message,
      token,
    },
  });
}

// ================================
// HISTORIAL CHATBOT
// ================================

export async function obtenerHistorialChats(
  estudianteId: number
) {

  return apiChatbot(
    `/chat/historial/${estudianteId}`
  );

}


export async function obtenerMensajesChat(
  chatId: number
) {

  return apiChatbot(
    `/chat/mensajes/${chatId}`
  );

}
