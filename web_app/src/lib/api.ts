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
