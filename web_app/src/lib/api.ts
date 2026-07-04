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
