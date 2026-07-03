from ..Services.login_service import LoginService
from ..Services.logout_service import LogoutService
from ..Services.password_service import PasswordChangeService, PasswordRecoverService
from ..Services.user_service import UserService
from ..Services.rol_service import RolService
from ..Services.user_rol_service import UserRolService
from ..Services.permiso_service import PermisoService
from ..Services.rol_permiso_service import RolPermisoService
from ..Services.auditoria_service import AuditoriaService

def load_routes(api):
    # SEG-R04: Login de usuario con JWT
    api.add_resource(LoginService, '/security/login')
    # SEG-R07: Cierre de sesión y control de tokens
    api.add_resource(LogoutService, '/security/logout')
    # SEG-R05: Cambio y recuperación de contraseña
    api.add_resource(PasswordChangeService, '/security/password/change')
    api.add_resource(PasswordRecoverService, '/security/password/recover')
    # SEG-R01: Gestión de usuarios
    api.add_resource(UserService, '/security/user')
    # SEG-R02: Gestión de roles
    api.add_resource(RolService, '/security/rol')
    # SEG-R03: Asignación de roles a usuarios
    api.add_resource(UserRolService, '/security/user-rol')
    # SEG-R06: Gestión de permisos por rol
    api.add_resource(PermisoService, '/security/permiso')
    api.add_resource(RolPermisoService, '/security/rol-permiso')
    # SEG-R08: Auditoría de accesos
    api.add_resource(AuditoriaService, '/security/auditoria')
